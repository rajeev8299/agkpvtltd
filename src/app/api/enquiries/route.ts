import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getAuthSession, requireAdminSession } from "@/lib/auth";
import { enquirySchema } from "@/lib/validations";
import { checkRateLimit, getClientIp, hashIp } from "@/lib/rate-limit";
import { sanitizePlainText } from "@/lib/utils";
import { sendEnquiryNotification } from "@/lib/email";

export async function GET() {
  const admin = await requireAdminSession();
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const enquiries = await prisma.enquiry.findMany({
      include: { project: { select: { id: true, title: true, slug: true } } },
      orderBy: { createdAt: "desc" },
      take: 200,
    });
    return NextResponse.json({ enquiries });
  } catch (error) {
    console.error("GET /api/enquiries error:", error);
    return NextResponse.json(
      { error: "Database unavailable while loading enquiries." },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  const ip = getClientIp(request.headers);
  const rate = checkRateLimit(`enquiry:${ip}`, 8, 10 * 60_000);
  if (!rate.allowed) {
    return NextResponse.json(
      { error: "Too many enquiries submitted. Please wait a few minutes and try again." },
      { status: 429 }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const parsed = enquirySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: parsed.error.issues[0]?.message || "Validation failed.",
        issues: parsed.error.issues,
      },
      { status: 400 }
    );
  }

  const data = parsed.data;
  if (data.website && data.website.length > 0) {
    return NextResponse.json({ error: "Submission rejected." }, { status: 400 });
  }

  const session = await getAuthSession().catch(() => null);

  try {
    let projectRecord: { id: string; title: string } | null = null;
    if (data.projectId) {
      projectRecord = await prisma.project.findUnique({
        where: { id: data.projectId },
        select: { id: true, title: true },
      });
    }

    const enquiry = await prisma.enquiry.create({
      data: {
        fullName: sanitizePlainText(data.fullName),
        email: data.email.trim().toLowerCase(),
        phone: data.phone ? sanitizePlainText(data.phone) : null,
        subject: data.subject ? sanitizePlainText(data.subject) : null,
        enquiryType: data.enquiryType,
        investmentHorizon: data.investmentHorizon
          ? sanitizePlainText(data.investmentHorizon)
          : null,
        investmentSize: data.investmentSize
          ? sanitizePlainText(data.investmentSize)
          : null,
        message: sanitizePlainText(data.message),
        sourcePage: data.sourcePage ? sanitizePlainText(data.sourcePage) : null,
        projectId: projectRecord?.id ?? null,
        userId: session?.user?.id ?? null,
        ipHash: hashIp(ip),
      },
    });

    // Fire email notification asynchronously without blocking response failure
    void sendEnquiryNotification({
      fullName: enquiry.fullName,
      email: enquiry.email,
      phone: enquiry.phone,
      subject: enquiry.subject,
      enquiryType: enquiry.enquiryType,
      projectName: projectRecord?.title,
      investmentHorizon: enquiry.investmentHorizon,
      investmentSize: enquiry.investmentSize,
      message: enquiry.message,
    });

    return NextResponse.json(
      {
        id: enquiry.id,
        message:
          "Thank you — your enquiry has been saved. Our advisory team will respond within one business day.",
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("POST /api/enquiries error:", error);
    return NextResponse.json(
      {
        error:
          "Unable to save enquiry right now. Please verify database connectivity or email inquiries@agk-prestige.com directly.",
      },
      { status: 503 }
    );
  }
}
