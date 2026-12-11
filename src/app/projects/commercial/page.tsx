import type { Metadata } from "next";
import {
  ProjectsCatalogView,
  type ProjectsCatalogSearchParams,
} from "@/components/projects/projects-catalog-view";

export const metadata: Metadata = {
  title: "Commercial Properties",
  description:
    "Institutional-grade commercial towers and low-rise business campuses from AGK.",
};

export const revalidate = 60;

export default async function CommercialProjectsPage({
  searchParams,
}: {
  searchParams: Promise<ProjectsCatalogSearchParams>;
}) {
  const params = await searchParams;
  return (
    <ProjectsCatalogView
      eyebrow="Institutional Grade"
      title="Commercial Properties"
      subtitle="Landmark commercial towers and landscaped business campuses engineered for global enterprises."
      lockedCategorySlug="commercial"
      searchParams={params}
      basePath="/projects/commercial"
    />
  );
}
