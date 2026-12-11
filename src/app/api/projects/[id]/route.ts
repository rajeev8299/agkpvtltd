import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdminSession } from "@/lib/auth";
import { projectSchema } from "@/lib/validations";
import { slugify } from "@/lib/utils";
import { revalidateProjectCatalog } from "@/lib/revalidate";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const admin = await requireAdminSession();
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;
  try {
    const project = await prisma.project.findUnique({
      where: { id },
      include: {
        category: true,
        location: true,
        images: { orderBy: { sortOrder: "asc" } },
        amenities: true,
        configurations: true,
      },
    });

    if (!project) {
      return NextResponse.json({ error: "Project not found." }, { status: 404 });
    }
    return NextResponse.json({ project });
  } catch (error) {
    console.error("GET /api/projects/[id] error:", error);
    return NextResponse.json({ error: "Database unavailable." }, { status: 500 });
  }
}

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const admin = await requireAdminSession();
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;
  const body = await request.json().catch(() => null);
  const parsed = projectSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: parsed.error.issues[0]?.message || "Invalid project data.",
        issues: parsed.error.issues,
      },
      { status: 400 }
    );
  }

  const data = parsed.data;
  const cleanSlug = slugify(data.slug || data.title);

  try {
    const project = await prisma.$transaction(async (tx) => {
      if (data.amenities !== undefined) {
        await tx.projectAmenity.deleteMany({ where: { projectId: id } });
      }
      if (data.configurations !== undefined) {
        await tx.propertyConfiguration.deleteMany({ where: { projectId: id } });
      }
      if (data.galleryImages !== undefined) {
        await tx.projectImage.deleteMany({ where: { projectId: id } });
      }

      return tx.project.update({
        where: { id },
        data: {
          title: data.title,
          slug: cleanSlug,
          status: data.status,
          availabilityLabel: data.availabilityLabel || null,
          shortDescription: data.shortDescription,
          fullDescription: data.fullDescription || null,
          heroImageUrl: data.heroImageUrl,
          featured: data.featured,
          isPublished: data.isPublished,
          needsAdminCompletion: data.needsAdminCompletion,
          startingPrice: data.startingPrice ?? null,
          currency: data.currency,
          priceDisplayNote: data.priceDisplayNote || null,
          minSizeSqFt: data.minSizeSqFt ?? null,
          maxSizeSqFt: data.maxSizeSqFt ?? null,
          possessionDate: data.possessionDate || null,
          approvalStatus: data.approvalStatus || null,
          brochureUrl: data.brochureUrl || null,
          floorPlanUrl: data.floorPlanUrl || null,
          mapEmbedUrl: data.mapEmbedUrl || null,
          latitude: data.latitude ?? null,
          longitude: data.longitude ?? null,
          specifications: data.specifications ?? undefined,
          nearbyFacilities: data.nearbyFacilities ?? undefined,
          seoTitle: data.seoTitle || null,
          seoDescription: data.seoDescription || null,
          categoryId: data.categoryId,
          locationId: data.locationId,
          images: data.galleryImages
            ? {
                create: data.galleryImages.map((img, i) => ({
                  url: img.url,
                  altText: img.altText,
                  caption: img.caption || null,
                  category: img.category || "exterior",
                  isPrimary: i === 0,
                  sortOrder: i + 1,
                })),
              }
            : undefined,
          amenities: data.amenities
            ? { create: data.amenities.map((name) => ({ name })) }
            : undefined,
          configurations: data.configurations
            ? {
                create: data.configurations.map((c) => ({
                  name: c.name,
                  areaSqFt: c.areaSqFt ?? null,
                  bedrooms: c.bedrooms ?? null,
                  bathrooms: c.bathrooms ?? null,
                  price: c.price ?? null,
                  availability: c.availability || null,
                })),
              }
            : undefined,
        },
        include: {
          category: true,
          location: true,
          images: true,
          amenities: true,
          configurations: true,
        },
      });
    });

    revalidateProjectCatalog(cleanSlug);

    return NextResponse.json({ project });
  } catch (error) {
    console.error("PATCH /api/projects/[id] error:", error);
    return NextResponse.json({ error: "Failed to update project." }, { status: 500 });
  }
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const admin = await requireAdminSession();
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;
  try {
    await prisma.project.delete({ where: { id } });
    revalidateProjectCatalog();
    return NextResponse.json({ deleted: true });
  } catch {
    return NextResponse.json({ error: "Project not found." }, { status: 404 });
  }
}
