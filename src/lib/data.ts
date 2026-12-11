import { Prisma, type ProjectStatus } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import {
  VERIFIED_CATEGORIES,
  VERIFIED_OFFICES,
  VERIFIED_PROJECTS_FALLBACK,
  VERIFIED_SETTINGS,
  VERIFIED_TEAM,
  type PublicProjectDTO,
} from "@/lib/baseline-data";

export interface ProjectFilterInput {
  status?: ProjectStatus;
  categorySlug?: string;
  locationSlug?: string;
  search?: string;
  minBudget?: number;
  maxBudget?: number;
  minSize?: number;
  featured?: boolean;
  sort?: "newest" | "title_asc" | "price_asc" | "price_desc";
  page?: number;
  pageSize?: number;
  includeUnpublished?: boolean;
}

const projectInclude = {
  category: { select: { id: true, name: true, slug: true } },
  location: {
    select: {
      id: true,
      name: true,
      slug: true,
      city: true,
      country: true,
      address: true,
      latitude: true,
      longitude: true,
    },
  },
  images: { orderBy: { sortOrder: "asc" as const } },
  amenities: true,
  configurations: true,
} satisfies Prisma.ProjectInclude;

type ProjectWithRelations = Prisma.ProjectGetPayload<{ include: typeof projectInclude }>;

function serializeProject(p: ProjectWithRelations): PublicProjectDTO {
  return {
    id: p.id,
    title: p.title,
    slug: p.slug,
    status: p.status,
    availabilityLabel: p.availabilityLabel,
    shortDescription: p.shortDescription,
    fullDescription: p.fullDescription,
    heroImageUrl: p.heroImageUrl,
    featured: p.featured,
    isPublished: p.isPublished,
    needsAdminCompletion: p.needsAdminCompletion,
    startingPrice: p.startingPrice ? Number(p.startingPrice) : null,
    currency: p.currency,
    priceDisplayNote: p.priceDisplayNote,
    minSizeSqFt: p.minSizeSqFt,
    maxSizeSqFt: p.maxSizeSqFt,
    possessionDate: p.possessionDate,
    approvalStatus: p.approvalStatus,
    brochureUrl: p.brochureUrl,
    floorPlanUrl: p.floorPlanUrl,
    mapEmbedUrl: p.mapEmbedUrl,
    latitude: p.latitude,
    longitude: p.longitude,
    specifications: Array.isArray(p.specifications)
      ? (p.specifications as Array<{ label: string; value: string }>)
      : null,
    nearbyFacilities: Array.isArray(p.nearbyFacilities)
      ? (p.nearbyFacilities as Array<{ name: string; distance?: string; type?: string }>)
      : null,
    seoTitle: p.seoTitle,
    seoDescription: p.seoDescription,
    category: p.category,
    location: p.location,
    images: p.images.map((img) => ({
      id: img.id,
      url: img.url,
      altText: img.altText,
      caption: img.caption,
      category: img.category,
      isPrimary: img.isPrimary,
      sortOrder: img.sortOrder,
    })),
    amenities: p.amenities.map((a) => ({
      id: a.id,
      name: a.name,
      icon: a.icon,
      description: a.description,
    })),
    configurations: p.configurations.map((c) => ({
      id: c.id,
      name: c.name,
      areaSqFt: c.areaSqFt,
      bedrooms: c.bedrooms,
      bathrooms: c.bathrooms,
      price: c.price ? Number(c.price) : null,
      floorPlanUrl: c.floorPlanUrl,
      availability: c.availability,
    })),
    createdAt: p.createdAt.toISOString(),
    updatedAt: p.updatedAt.toISOString(),
  };
}

function filterFallbackProjects(input: ProjectFilterInput): {
  items: PublicProjectDTO[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
  dbConnected: boolean;
} {
  let list = [...VERIFIED_PROJECTS_FALLBACK];

  if (input.status) {
    list = list.filter((p) => p.status === input.status);
  }
  if (input.categorySlug && input.categorySlug !== "all") {
    list = list.filter((p) => p.category.slug === input.categorySlug);
  }
  if (input.locationSlug && input.locationSlug !== "all") {
    list = list.filter((p) => p.location.slug === input.locationSlug);
  }
  if (input.featured !== undefined) {
    list = list.filter((p) => p.featured === input.featured);
  }
  if (input.search) {
    const q = input.search.toLowerCase();
    list = list.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.shortDescription.toLowerCase().includes(q) ||
        p.category.name.toLowerCase().includes(q) ||
        p.location.city.toLowerCase().includes(q)
    );
  }
  if (input.minBudget !== undefined) {
    list = list.filter((p) => p.startingPrice !== null && p.startingPrice >= input.minBudget!);
  }
  if (input.maxBudget !== undefined) {
    list = list.filter((p) => p.startingPrice !== null && p.startingPrice <= input.maxBudget!);
  }
  if (input.minSize !== undefined) {
    list = list.filter(
      (p) => (p.maxSizeSqFt ?? p.minSizeSqFt ?? 0) >= input.minSize!
    );
  }

  if (input.sort === "title_asc") {
    list.sort((a, b) => a.title.localeCompare(b.title));
  } else if (input.sort === "price_asc") {
    list.sort((a, b) => (a.startingPrice ?? Number.MAX_SAFE_INTEGER) - (b.startingPrice ?? Number.MAX_SAFE_INTEGER));
  } else if (input.sort === "price_desc") {
    list.sort((a, b) => (b.startingPrice ?? -1) - (a.startingPrice ?? -1));
  }

  const pageSize = Math.max(1, Math.min(input.pageSize ?? 9, 50));
  const page = Math.max(1, input.page ?? 1);
  const total = list.length;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const paged = list.slice((page - 1) * pageSize, page * pageSize);

  return { items: paged, total, page, pageSize, totalPages, dbConnected: false };
}

const hasDatabaseUrl = () => Boolean(process.env.DATABASE_URL);

export async function getProjects(input: ProjectFilterInput = {}) {
  if (!hasDatabaseUrl()) {
    return filterFallbackProjects(input);
  }
  try {
    const where: Prisma.ProjectWhereInput = {};
    if (!input.includeUnpublished) {
      where.isPublished = true;
    }
    if (input.status) {
      where.status = input.status;
    }
    if (input.categorySlug && input.categorySlug !== "all") {
      where.category = { slug: input.categorySlug };
    }
    if (input.locationSlug && input.locationSlug !== "all") {
      where.location = { slug: input.locationSlug };
    }
    if (input.featured !== undefined) {
      where.featured = input.featured;
    }
    const andClauses: Prisma.ProjectWhereInput[] = [];
    if (input.search) {
      andClauses.push({
        OR: [
          { title: { contains: input.search, mode: "insensitive" } },
          { shortDescription: { contains: input.search, mode: "insensitive" } },
          { category: { name: { contains: input.search, mode: "insensitive" } } },
          { location: { city: { contains: input.search, mode: "insensitive" } } },
        ],
      });
    }
    if (input.minBudget !== undefined || input.maxBudget !== undefined) {
      andClauses.push({
        startingPrice: {
          ...(input.minBudget !== undefined ? { gte: input.minBudget } : {}),
          ...(input.maxBudget !== undefined ? { lte: input.maxBudget } : {}),
        },
      });
    }
    if (input.minSize !== undefined) {
      andClauses.push({
        OR: [
          { minSizeSqFt: { gte: input.minSize } },
          { maxSizeSqFt: { gte: input.minSize } },
        ],
      });
    }
    if (andClauses.length > 0) {
      where.AND = andClauses;
    }

    let orderBy: Prisma.ProjectOrderByWithRelationInput = { createdAt: "desc" };
    if (input.sort === "title_asc") orderBy = { title: "asc" };
    else if (input.sort === "price_asc") orderBy = { startingPrice: "asc" };
    else if (input.sort === "price_desc") orderBy = { startingPrice: "desc" };

    const pageSize = Math.max(1, Math.min(input.pageSize ?? 9, 50));
    const page = Math.max(1, input.page ?? 1);

    const [rows, total] = await Promise.all([
      prisma.project.findMany({
        where,
        include: projectInclude,
        orderBy,
        skip: (page - 1) * pageSize,
        take: pageSize,
      }),
      prisma.project.count({ where }),
    ]);

    return {
      items: rows.map(serializeProject),
      total,
      page,
      pageSize,
      totalPages: Math.max(1, Math.ceil(total / pageSize)),
      dbConnected: true,
    };
  } catch {
    return filterFallbackProjects(input);
  }
}

export async function getProjectBySlug(slug: string): Promise<PublicProjectDTO | null> {
  if (!hasDatabaseUrl()) {
    return VERIFIED_PROJECTS_FALLBACK.find((p) => p.slug === slug) ?? null;
  }
  try {
    const project = await prisma.project.findUnique({
      where: { slug },
      include: projectInclude,
    });
    if (!project || !project.isPublished) return null;
    return serializeProject(project);
  } catch {
    return VERIFIED_PROJECTS_FALLBACK.find((p) => p.slug === slug) ?? null;
  }
}

export async function getSimilarProjects(
  projectId: string,
  categorySlug: string,
  limit = 3
): Promise<PublicProjectDTO[]> {
  if (!hasDatabaseUrl()) {
    const sameCat = VERIFIED_PROJECTS_FALLBACK.filter(
      (p) => p.id !== projectId && p.category.slug === categorySlug
    );
    const pool =
      sameCat.length > 0
        ? sameCat
        : VERIFIED_PROJECTS_FALLBACK.filter((p) => p.id !== projectId);
    return pool.slice(0, limit);
  }
  try {
    const rows = await prisma.project.findMany({
      where: {
        isPublished: true,
        id: { not: projectId },
        category: { slug: categorySlug },
      },
      include: projectInclude,
      take: limit,
      orderBy: { featured: "desc" },
    });
    if (rows.length > 0) return rows.map(serializeProject);

    const fallbackRows = await prisma.project.findMany({
      where: { isPublished: true, id: { not: projectId } },
      include: projectInclude,
      take: limit,
    });
    return fallbackRows.map(serializeProject);
  } catch {
    const sameCat = VERIFIED_PROJECTS_FALLBACK.filter(
      (p) => p.id !== projectId && p.category.slug === categorySlug
    );
    const pool =
      sameCat.length > 0
        ? sameCat
        : VERIFIED_PROJECTS_FALLBACK.filter((p) => p.id !== projectId);
    return pool.slice(0, limit);
  }
}

export async function getCategories() {
  if (!hasDatabaseUrl()) {
    return VERIFIED_CATEGORIES.map((c, idx) => ({
      ...c,
      description: null,
      sortOrder: idx + 1,
      _count: {
        projects: VERIFIED_PROJECTS_FALLBACK.filter((p) => p.category.slug === c.slug).length,
      },
    }));
  }
  try {
    const rows = await prisma.propertyCategory.findMany({
      orderBy: { sortOrder: "asc" },
      include: { _count: { select: { projects: true } } },
    });
    return rows;
  } catch {
    return VERIFIED_CATEGORIES.map((c, idx) => ({
      ...c,
      description: null,
      sortOrder: idx + 1,
      _count: {
        projects: VERIFIED_PROJECTS_FALLBACK.filter((p) => p.category.slug === c.slug).length,
      },
    }));
  }
}

export async function getLocations() {
  if (!hasDatabaseUrl()) {
    return VERIFIED_OFFICES.map((o) => ({
      id: o.id,
      name: o.name,
      slug: o.id,
      city: o.city,
      country: o.country,
      address: o.address,
      latitude: o.latitude,
      longitude: o.longitude,
    }));
  }
  try {
    return await prisma.location.findMany({ orderBy: { name: "asc" } });
  } catch {
    return VERIFIED_OFFICES.map((o) => ({
      id: o.id,
      name: o.name,
      slug: o.id,
      city: o.city,
      country: o.country,
      address: o.address,
      latitude: o.latitude,
      longitude: o.longitude,
    }));
  }
}

export async function getPublishedTestimonials() {
  if (!hasDatabaseUrl()) return [];
  try {
    return await prisma.testimonial.findMany({
      where: { isPublished: true },
      orderBy: { sortOrder: "asc" },
    });
  } catch {
    return [];
  }
}

export async function getPublishedBlogs(limit = 6, categorySlug?: string) {
  if (!hasDatabaseUrl()) return [];
  try {
    return await prisma.blog.findMany({
      where: {
        isPublished: true,
        ...(categorySlug && categorySlug !== "all" ? { category: { slug: categorySlug } } : {}),
      },
      include: {
        category: true,
        author: { select: { name: true } },
      },
      orderBy: { publishedAt: "desc" },
      take: limit,
    });
  } catch {
    return [];
  }
}

export async function getBlogBySlug(slug: string) {
  if (!hasDatabaseUrl()) return null;
  try {
    const blog = await prisma.blog.findUnique({
      where: { slug },
      include: { category: true, author: { select: { name: true } } },
    });
    if (!blog || !blog.isPublished) return null;
    return blog;
  } catch {
    return null;
  }
}

export async function getTeamMembers() {
  if (!hasDatabaseUrl()) return VERIFIED_TEAM;
  try {
    const members = await prisma.teamMember.findMany({
      where: { isPublished: true },
      orderBy: { sortOrder: "asc" },
    });
    return members.length > 0 ? members : VERIFIED_TEAM;
  } catch {
    return VERIFIED_TEAM;
  }
}

export async function getSiteSettings(): Promise<Record<string, string>> {
  if (!hasDatabaseUrl()) return VERIFIED_SETTINGS;
  try {
    const rows = await prisma.siteSetting.findMany();
    if (rows.length === 0) return VERIFIED_SETTINGS;
    const map: Record<string, string> = { ...VERIFIED_SETTINGS };
    for (const row of rows) {
      map[row.key] = row.value;
    }
    return map;
  } catch {
    return VERIFIED_SETTINGS;
  }
}

export async function getAllPortfolioImages() {
  if (!hasDatabaseUrl()) {
    return VERIFIED_PROJECTS_FALLBACK.flatMap((p) =>
      p.images.map((img) => ({
        id: img.id,
        url: img.url,
        altText: img.altText,
        caption: img.caption || p.title,
        category: img.category,
        projectTitle: p.title,
        projectSlug: p.slug,
        projectCategoryName: p.category.name,
      }))
    );
  }
  try {
    const rows = await prisma.projectImage.findMany({
      where: { project: { isPublished: true } },
      include: {
        project: {
          select: {
            title: true,
            slug: true,
            category: { select: { name: true, slug: true } },
          },
        },
      },
      orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }],
    });
    return rows.map((img) => ({
      id: img.id,
      url: img.url,
      altText: img.altText,
      caption: img.caption || img.project.title,
      category: img.category,
      projectTitle: img.project.title,
      projectSlug: img.project.slug,
      projectCategoryName: img.project.category.name,
    }));
  } catch {
    return VERIFIED_PROJECTS_FALLBACK.flatMap((p) =>
      p.images.map((img) => ({
        id: img.id,
        url: img.url,
        altText: img.altText,
        caption: img.caption || p.title,
        category: img.category,
        projectTitle: p.title,
        projectSlug: p.slug,
        projectCategoryName: p.category.name,
      }))
    );
  }
}
