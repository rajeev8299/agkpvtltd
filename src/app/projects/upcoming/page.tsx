import type { Metadata } from "next";
import {
  ProjectsCatalogView,
  type ProjectsCatalogSearchParams,
} from "@/components/projects/projects-catalog-view";

export const metadata: Metadata = {
  title: "Upcoming Projects",
  description:
    "Preview AGK's upcoming developments in planning and pre-launch phases.",
};

export const revalidate = 60;

export default async function UpcomingProjectsPage({
  searchParams,
}: {
  searchParams: Promise<ProjectsCatalogSearchParams>;
}) {
  const params = await searchParams;
  return (
    <ProjectsCatalogView
      eyebrow="Future Launches"
      title="Upcoming Projects"
      subtitle="Pre-launch masterplans and private commissions currently in architectural planning."
      lockedStatus="UPCOMING"
      searchParams={params}
      basePath="/projects/upcoming"
    />
  );
}
