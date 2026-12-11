import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdminSession } from "@/lib/auth";
import { getProjects } from "@/lib/data";
import { projectSchema } from "@/lib/validations";
import { slugify } from "@/lib/utils";
import { revalidateProjectCatalog } from "@/lib/revalidate";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const status = searchParams.get("status");
  const category = searchParams.get("category") || undefined;
  const location = searchParams.get("location") || undefined;
  const search = searchParams.get("search") || undefined;
  const minBudgetRaw = searchParams.get("minBudget");
  const maxBudgetRaw = searchParams.get("maxBudget");
  const minSizeRaw = searchParams.get("minSize");
  const sortParam = searchParams.get("sort");
  const featuredParam = searchParams.get("featured");
  const page = Number(searchParams.get("page") || "1") || 1;
  const pageSize = Number(searchParams.get("pageSize") || "12") || 12;

  const minBudget = minBudgetRaw ? Number(minBudgetRaw) : undefined;
  const maxBudget = maxBudgetRaw ? Number(maxBudgetRaw) : undefined;
  const minSize = minSizeRaw ? Number(minSizeRaw) : undefined;

  const sort =
    sortParam === "title_asc" || sortParam === "price_asc" || sortParam === "price_desc"
      ? sortParam
      : "newest";

  const result = await getProjects({
    status:
      status === "ONGOING" || status === "UPCOMING" || status === "COMPLETED"
        ? status
        : undefined,
    categorySlug: category,
    locationSlug: location,
    search,
    minBudget: Number.isFinite(minBudget) ? minBudget : undefined,
    maxBudget: Number.isFinite(maxBudget) ? maxBudget : undefined,
    minSize: Number.isFinite(minSize) ? minSize : undefined,
    featured: featuredParam === "true" ? true : featuredParam === "false" ? false : undefined,
    sort,
    page,
    pageSize,
  });

  return NextResponse.json(result);
}

export async function POST(request: Request) {
  const admin = await requireAdminSession();
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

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
    const project = await prisma.project.create({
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
        images: {
          create:
            data.galleryImages && data.galleryImages.length > 0
              ? data.galleryImages.map((img, i) => ({
                  url: img.url,
                  altText: img.altText,
                  caption: img.caption || null,
                  category: img.category || "exterior",
                  isPrimary: i === 0,
                  sortOrder: i + 1,
                }))
              : [
                  {
                    url: data.heroImageUrl,
                    altText: data.title,
                    caption: data.title,
                    category: "exterior",
                    isPrimary: true,
                    sortOrder: 1,
                  },
                ],
        },
        amenities: data.amenities?.length
          ? { create: data.amenities.map((name) => ({ name })) }
          : undefined,
        configurations: data.configurations?.length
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
      include: { category: true, location: true, images: true, amenities: true, configurations: true },
    });

    revalidateProjectCatalog(cleanSlug);

    return NextResponse.json({ project }, { status: 201 });
  } catch (error) {
    console.error("POST /api/projects error:", error);
    return NextResponse.json(
      { error: "Failed to create project. Ensure slug is unique and DB is connected." },
      { status: 500 }
    );
  }
}
