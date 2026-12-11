import type { Metadata } from "next";
import {
  ProjectsCatalogView,
  type ProjectsCatalogSearchParams,
} from "@/components/projects/projects-catalog-view";

export const metadata: Metadata = {
  title: "All Developments & Projects",
  description:
    "Explore AGK's global portfolio of ongoing, upcoming, and completed residential, commercial, and mixed-use developments.",
};

export const revalidate = 60;

export default async function ProjectsPage({
  searchParams,
}: {
  searchParams: Promise<ProjectsCatalogSearchParams>;
}) {
  const params = await searchParams;
  return (
    <ProjectsCatalogView
      eyebrow="Our Developments"
      title="Projects"
      subtitle="A global portfolio of architecturally distinguished residential, commercial, and mixed-use landmarks."
      searchParams={params}
      basePath="/projects"
    />
  );
}
