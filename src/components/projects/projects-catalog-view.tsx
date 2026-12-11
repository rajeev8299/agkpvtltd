import Link from "next/link";
import { Suspense } from "react";
import type { ProjectStatus } from "@prisma/client";
import { getCategories, getLocations, getProjects } from "@/lib/data";
import { ProjectCard } from "@/components/projects/project-card";
import { ProjectFilters } from "@/components/projects/project-filters";
import { PageHero } from "@/components/layout/page-hero";
import { Button } from "@/components/ui/button";

export interface ProjectsCatalogSearchParams {
  search?: string;
  location?: string;
  category?: string;
  status?: string;
  minBudget?: string;
  maxBudget?: string;
  minSize?: string;
  sort?: string;
  page?: string;
}

interface ProjectsCatalogViewProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  lockedStatus?: ProjectStatus;
  lockedCategorySlug?: string;
  searchParams: ProjectsCatalogSearchParams;
  basePath: string;
}

export async function ProjectsCatalogView({
  eyebrow,
  title,
  subtitle,
  lockedStatus,
  lockedCategorySlug,
  searchParams,
  basePath,
}: ProjectsCatalogViewProps) {
  const statusVal =
    lockedStatus ||
    (searchParams.status === "ONGOING" ||
    searchParams.status === "UPCOMING" ||
    searchParams.status === "COMPLETED"
      ? searchParams.status
      : undefined);

  const categoryVal = lockedCategorySlug || searchParams.category || undefined;
  const pageNum = Math.max(1, Number(searchParams.page || "1") || 1);

  const minBudget = searchParams.minBudget ? Number(searchParams.minBudget) : undefined;
  const maxBudget = searchParams.maxBudget ? Number(searchParams.maxBudget) : undefined;
  const minSize = searchParams.minSize ? Number(searchParams.minSize) : undefined;

  const sortVal =
    searchParams.sort === "title_asc" ||
    searchParams.sort === "price_asc" ||
    searchParams.sort === "price_desc"
      ? searchParams.sort
      : "newest";

  const [projectsRes, categories, locations] = await Promise.all([
    getProjects({
      status: statusVal,
      categorySlug: categoryVal,
      locationSlug: searchParams.location,
      search: searchParams.search,
      minBudget: Number.isFinite(minBudget) ? minBudget : undefined,
      maxBudget: Number.isFinite(maxBudget) ? maxBudget : undefined,
      minSize: Number.isFinite(minSize) ? minSize : undefined,
      sort: sortVal,
      page: pageNum,
      pageSize: 9,
    }),
    getCategories(),
    getLocations(),
  ]);

  const buildPageHref = (targetPage: number) => {
    const params = new URLSearchParams();
    if (searchParams.search) params.set("search", searchParams.search);
    if (searchParams.location) params.set("location", searchParams.location);
    if (!lockedCategorySlug && searchParams.category)
      params.set("category", searchParams.category);
    if (!lockedStatus && searchParams.status) params.set("status", searchParams.status);
    if (searchParams.minBudget) params.set("minBudget", searchParams.minBudget);
    if (searchParams.maxBudget) params.set("maxBudget", searchParams.maxBudget);
    if (searchParams.minSize) params.set("minSize", searchParams.minSize);
    if (searchParams.sort) params.set("sort", searchParams.sort);
    params.set("page", String(targetPage));
    return `${basePath}?${params.toString()}`;
  };

  return (
    <>
      <PageHero eyebrow={eyebrow} title={title} subtitle={subtitle} />

      {/* Quick category/status sub-nav */}
      <div className="border-b border-line bg-white">
        <div className="agk-container flex flex-wrap items-center gap-2 py-3 text-xs font-semibold">
          {[
            { label: "All Projects", href: "/projects" },
            { label: "Ongoing", href: "/projects/ongoing" },
            { label: "Upcoming", href: "/projects/upcoming" },
            { label: "Completed", href: "/projects/completed" },
            { label: "Residential", href: "/projects/residential" },
            { label: "Commercial", href: "/projects/commercial" },
          ].map((tab) => (
            <Link
              key={tab.href}
              href={tab.href}
              className={
                basePath === tab.href
                  ? "rounded-lg bg-black px-3.5 py-1.5 text-white"
                  : "rounded-lg px-3.5 py-1.5 text-ink-700 hover:bg-cream-200 hover:text-black"
              }
            >
              {tab.label}
            </Link>
          ))}
        </div>
      </div>

      <section className="py-14 sm:py-16">
        <div className="agk-container">
          <Suspense fallback={null}>
            <ProjectFilters
              categories={categories}
              locations={locations}
              lockedStatus={lockedStatus}
              lockedCategorySlug={lockedCategorySlug}
            />
          </Suspense>

          <div className="mb-6 flex items-center justify-between text-xs text-ink-500">
            <span>
              Showing <strong className="text-navy-950">{projectsRes.items.length}</strong> of{" "}
              <strong className="text-navy-950">{projectsRes.total}</strong> developments
            </span>
            <span>
              Page {projectsRes.page} of {projectsRes.totalPages}
            </span>
          </div>

          {projectsRes.items.length > 0 ? (
            <div className="agk-auto-grid">
              {projectsRes.items.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          ) : (
            <div className="rounded-lg border border-dashed border-line bg-cream-100 p-12 text-center">
              <h2 className="font-serif text-2xl font-bold text-navy-950 mb-2">
                No Matching Developments Found
              </h2>
              <p className="text-sm text-ink-700 mb-6">
                Adjust your search criteria or browse our complete portfolio of residential and
                commercial developments.
              </p>
              <Button asChild variant="navy">
                <Link href={basePath}>Clear All Filters</Link>
              </Button>
            </div>
          )}

          {projectsRes.totalPages > 1 && (
            <div className="mt-12 flex flex-wrap items-center justify-center gap-2">
              {projectsRes.page > 1 && (
                <Button asChild variant="outlineDark" size="sm">
                  <Link href={buildPageHref(projectsRes.page - 1)}>Previous</Link>
                </Button>
              )}
              {Array.from({ length: projectsRes.totalPages }, (_, i) => i + 1).map((p) => (
                <Button
                  key={p}
                  asChild
                  variant={p === projectsRes.page ? "navy" : "outlineDark"}
                  size="sm"
                >
                  <Link href={buildPageHref(p)}>{p}</Link>
                </Button>
              ))}
              {projectsRes.page < projectsRes.totalPages && (
                <Button asChild variant="outlineDark" size="sm">
                  <Link href={buildPageHref(projectsRes.page + 1)}>Next</Link>
                </Button>
              )}
            </div>
          )}
        </div>
      </section>

      <section className="bg-black py-16 text-center text-white">
        <div className="agk-container-narrow max-w-2xl">
          <h2 className="agk-h2 font-bold text-white mb-4">
            Have a Development in Mind?
          </h2>
          <p className="text-white/75 mb-7">
            Our architectural and investment teams collaborate closely with private clients and
            institutions to bring visionary developments to life.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button
              asChild
              size="lg"
              className="bg-white text-black border-white hover:bg-[#f1f1f1]"
            >
              <Link href="/contact">Enquire Now</Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/investment">Bespoke Investment</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
