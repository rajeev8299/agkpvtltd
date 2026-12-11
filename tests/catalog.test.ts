import { describe, expect, it } from "vitest";
import { getProjectBySlug, getProjects, getSimilarProjects } from "@/lib/data";

describe("Project catalog queries (fallback dataset)", () => {
  it("filters ongoing, upcoming, and completed projects accurately", async () => {
    const ongoing = await getProjects({ status: "ONGOING", pageSize: 20 });
    const upcoming = await getProjects({ status: "UPCOMING", pageSize: 20 });
    const completed = await getProjects({ status: "COMPLETED", pageSize: 20 });

    expect(ongoing.items.length).toBe(4);
    expect(upcoming.items.length).toBe(2);
    expect(completed.items.length).toBe(3);
    expect(ongoing.total + upcoming.total + completed.total).toBe(9);
  });

  it("filters residential and commercial categories and supports search", async () => {
    const residential = await getProjects({ categorySlug: "residential", pageSize: 20 });
    const commercial = await getProjects({ categorySlug: "commercial", pageSize: 20 });
    const search = await getProjects({ search: "Skyline" });

    expect(residential.items.every((p) => p.category.slug === "residential")).toBe(true);
    expect(commercial.items.every((p) => p.category.slug === "commercial")).toBe(true);
    expect(search.items[0]?.slug).toBe("the-skyline-residences");
  });

  it("resolves project detail and similar properties by slug", async () => {
    const project = await getProjectBySlug("arco-financial-tower");
    expect(project).not.toBeNull();
    expect(project?.title).toBe("Arco Financial Tower");

    const similar = await getSimilarProjects(project!.id, project!.category.slug, 3);
    expect(similar.length).toBeGreaterThan(0);
    expect(similar.some((p) => p.id === project!.id)).toBe(false);
  });

  it("combines search and minSize filters with AND semantics", async () => {
    const combined = await getProjects({ search: "Skyline", minSize: 5000 });
    // Fallback projects have null minSizeSqFt/maxSizeSqFt, so minSize 5000 must filter them out
    expect(combined.items.length).toBe(0);
  });
});
