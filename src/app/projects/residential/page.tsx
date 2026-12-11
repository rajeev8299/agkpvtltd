import type { Metadata } from "next";
import {
  ProjectsCatalogView,
  type ProjectsCatalogSearchParams,
} from "@/components/projects/projects-catalog-view";

export const metadata: Metadata = {
  title: "Residential Properties",
  description:
    "Explore AGK's luxury residential towers, penthouses, and coastal villas.",
};

export const revalidate = 60;

export default async function ResidentialProjectsPage({
  searchParams,
}: {
  searchParams: Promise<ProjectsCatalogSearchParams>;
}) {
  const params = await searchParams;
  return (
    <ProjectsCatalogView
      eyebrow="Luxury Living"
      title="Residential Properties"
      subtitle="Signature penthouse collections, twin residential towers, and private coastal villas."
      lockedCategorySlug="residential"
      searchParams={params}
      basePath="/projects/residential"
    />
  );
}
