import { NextResponse } from "next/server";
import crypto from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";
import { requireAdminSession } from "@/lib/auth";
import { checkRateLimit } from "@/lib/rate-limit";

const MAX_BYTES = 5 * 1024 * 1024; // 5 MB

const ALLOWED_SIGNATURES: Array<{
  mime: string;
  ext: string;
  check: (buf: Buffer) => boolean;
}> = [
  {
    mime: "image/jpeg",
    ext: "jpg",
    check: (buf) => buf.length >= 3 && buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff,
  },
  {
    mime: "image/png",
    ext: "png",
    check: (buf) =>
      buf.length >= 8 &&
      buf[0] === 0x89 &&
      buf[1] === 0x50 &&
      buf[2] === 0x4e &&
      buf[3] === 0x47,
  },
  {
    mime: "image/webp",
    ext: "webp",
    check: (buf) =>
      buf.length >= 12 &&
      buf.subarray(0, 4).toString("ascii") === "RIFF" &&
      buf.subarray(8, 12).toString("ascii") === "WEBP",
  },
];

export async function POST(request: Request) {
  const admin = await requireAdminSession();
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const rate = checkRateLimit(`upload:${admin.user.id}`, 30, 10 * 60_000);
  if (!rate.allowed) {
    return NextResponse.json({ error: "Upload rate limit exceeded." }, { status: 429 });
  }

  const formData = await request.formData().catch(() => null);
  const file = formData?.get("file");

  if (!(file instanceof File)) {
    return NextResponse.json({ error: "No image file uploaded." }, { status: 400 });
  }

  if (file.size <= 0 || file.size > MAX_BYTES) {
    return NextResponse.json(
      { error: "File must be between 1 byte and 5 MB." },
      { status: 400 }
    );
  }

  const arrayBuffer = await file.arrayBuffer();
  const buffer = Buffer.from(arrayBuffer);

  const matched = ALLOWED_SIGNATURES.find(
    (sig) => sig.mime === file.type && sig.check(buffer)
  );

  if (!matched) {
    return NextResponse.json(
      { error: "Only valid JPEG, PNG, or WebP images are permitted." },
      { status: 400 }
    );
  }

  const safeFilename = `${crypto.randomUUID()}.${matched.ext}`;
  const blobToken = process.env.BLOB_READ_WRITE_TOKEN;

  try {
    if (blobToken) {
      const blobRes = await fetch(
        `https://blob.vercel-storage.com/uploads/${encodeURIComponent(safeFilename)}`,
        {
          method: "PUT",
          headers: {
            Authorization: `Bearer ${blobToken}`,
            "x-api-version": "7",
            "x-content-type": matched.mime,
          },
          body: buffer,
        }
      );

      if (!blobRes.ok) {
        const errText = await blobRes.text().catch(() => "");
        console.error("Vercel Blob upload failed:", blobRes.status, errText);
        return NextResponse.json(
          { error: "Failed to store image in Vercel Blob storage." },
          { status: 502 }
        );
      }

      const blobJson = (await blobRes.json()) as { url?: string };
      if (!blobJson.url) {
        return NextResponse.json(
          { error: "Vercel Blob did not return a public image URL." },
          { status: 502 }
        );
      }

      return NextResponse.json({ url: blobJson.url }, { status: 201 });
    }

    if (process.env.VERCEL) {
      return NextResponse.json(
        {
          error:
            "Direct file uploads on Vercel require BLOB_READ_WRITE_TOKEN. Configure Vercel Blob in Project Settings or paste an external HTTPS image URL.",
        },
        { status: 503 }
      );
    }

    const uploadDir = path.join(process.cwd(), "public", "uploads");
    await fs.mkdir(uploadDir, { recursive: true });

    const destination = path.join(uploadDir, safeFilename);
    await fs.writeFile(destination, buffer);

    return NextResponse.json({ url: `/uploads/${safeFilename}` }, { status: 201 });
  } catch (error) {
    console.error("POST /api/upload error:", error);
    return NextResponse.json({ error: "Failed to store uploaded image." }, { status: 500 });
  }
}
