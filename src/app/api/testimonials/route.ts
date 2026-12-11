import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { requireAdminSession } from "@/lib/auth";
import { testimonialSchema } from "@/lib/validations";

export async function GET() {
  const admin = await requireAdminSession();
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    const testimonials = await prisma.testimonial.findMany({
      orderBy: { sortOrder: "asc" },
    });
    return NextResponse.json({ testimonials });
  } catch (error) {
    console.error("GET /api/testimonials error:", error);
    return NextResponse.json({ error: "Database unavailable." }, { status: 500 });
  }
}

export async function POST(request: Request) {
  const admin = await requireAdminSession();
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json().catch(() => null);
  const parsed = testimonialSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Invalid testimonial data." },
      { status: 400 }
    );
  }

  try {
    const testimonial = await prisma.testimonial.create({
      data: {
        clientName: parsed.data.clientName,
        clientRole: parsed.data.clientRole || null,
        companyOrLocation: parsed.data.companyOrLocation || null,
        quote: parsed.data.quote,
        rating: parsed.data.rating,
        projectName: parsed.data.projectName || null,
        isPublished: parsed.data.isPublished,
        sortOrder: parsed.data.sortOrder,
      },
    });

    revalidatePath("/");
    revalidatePath("/about");
    return NextResponse.json({ testimonial }, { status: 201 });
  } catch (error) {
    console.error("POST /api/testimonials error:", error);
    return NextResponse.json({ error: "Database unavailable." }, { status: 500 });
  }
}
