import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { requireAdminSession } from "@/lib/auth";
import { blogSchema } from "@/lib/validations";
import { slugify } from "@/lib/utils";

export async function GET() {
  const admin = await requireAdminSession();
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const blogs = await prisma.blog.findMany({
      include: { category: true },
      orderBy: { createdAt: "desc" },
    });
    return NextResponse.json({ blogs });
  } catch (error) {
    console.error("GET /api/blogs error:", error);
    return NextResponse.json({ error: "Database unavailable." }, { status: 500 });
  }
}

export async function POST(request: Request) {
  const admin = await requireAdminSession();
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json().catch(() => null);
  const parsed = blogSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Invalid blog article data." },
      { status: 400 }
    );
  }

  const data = parsed.data;
  const cleanSlug = slugify(data.slug || data.title);

  try {
    const blog = await prisma.blog.create({
      data: {
        title: data.title,
        slug: cleanSlug,
        excerpt: data.excerpt,
        content: data.content,
        coverImageUrl: data.coverImageUrl || null,
        isPublished: data.isPublished,
        publishedAt: data.isPublished ? new Date() : null,
        seoTitle: data.seoTitle || null,
        seoDescription: data.seoDescription || null,
        categoryId: data.categoryId,
        authorId: admin.user.id,
      },
      include: { category: true },
    });

    revalidatePath("/");
    revalidatePath("/blog");
    revalidatePath(`/blog/${cleanSlug}`);
    revalidatePath("/sitemap.xml");
    return NextResponse.json({ blog }, { status: 201 });
  } catch (error) {
    console.error("POST /api/blogs error:", error);
    return NextResponse.json(
      { error: "Failed to save article. Ensure title/slug is unique and database is connected." },
      { status: 400 }
    );
  }
}
