import type { Metadata } from "next";
import {
  ProjectsCatalogView,
  type ProjectsCatalogSearchParams,
} from "@/components/projects/projects-catalog-view";

export const metadata: Metadata = {
  title: "Completed Projects",
  description:
    "Explore AGK's delivered residential villas, commercial campuses, and private estates.",
};

export const revalidate = 60;

export default async function CompletedProjectsPage({
  searchParams,
}: {
  searchParams: Promise<ProjectsCatalogSearchParams>;
}) {
  const params = await searchParams;
  return (
    <ProjectsCatalogView
      eyebrow="Delivered Landmarks"
      title="Completed Projects"
      subtitle="Delivered residential enclaves, institutional campuses, and bespoke private commissions."
      lockedStatus="COMPLETED"
      searchParams={params}
      basePath="/projects/completed"
    />
  );
}
