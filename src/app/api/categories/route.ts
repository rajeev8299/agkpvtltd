import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdminSession } from "@/lib/auth";
import { categorySchema } from "@/lib/validations";
import { slugify } from "@/lib/utils";
import { revalidateProjectCatalog } from "@/lib/revalidate";

export async function GET() {
  try {
    const categories = await prisma.propertyCategory.findMany({
      orderBy: { sortOrder: "asc" },
      include: { _count: { select: { projects: true } } },
    });
    return NextResponse.json({ categories });
  } catch {
    return NextResponse.json({ error: "Database unavailable." }, { status: 500 });
  }
}

export async function POST(request: Request) {
  const admin = await requireAdminSession();
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json().catch(() => null);
  const parsed = categorySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Invalid category data." },
      { status: 400 }
    );
  }

  try {
    const category = await prisma.propertyCategory.create({
      data: {
        name: parsed.data.name,
        slug: slugify(parsed.data.slug || parsed.data.name),
        description: parsed.data.description || null,
        sortOrder: parsed.data.sortOrder,
      },
    });
    revalidateProjectCatalog();
    return NextResponse.json({ category }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Failed to create category. Name/slug must be unique." },
      { status: 400 }
    );
  }
}
