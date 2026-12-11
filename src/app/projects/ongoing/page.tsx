import type { Metadata } from "next";
import {
  ProjectsCatalogView,
  type ProjectsCatalogSearchParams,
} from "@/components/projects/projects-catalog-view";

export const metadata: Metadata = {
  title: "Ongoing Projects",
  description:
    "Discover AGK's active ongoing developments currently available or under construction.",
};

export const revalidate = 60;

export default async function OngoingProjectsPage({
  searchParams,
}: {
  searchParams: Promise<ProjectsCatalogSearchParams>;
}) {
  const params = await searchParams;
  return (
    <ProjectsCatalogView
      eyebrow="Active Developments"
      title="Ongoing Projects"
      subtitle="Residences, commercial towers, and mixed-use masterplans currently active or under construction."
      lockedStatus="ONGOING"
      searchParams={params}
      basePath="/projects/ongoing"
    />
  );
}
