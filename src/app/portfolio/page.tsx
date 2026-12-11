import type { Metadata } from "next";
import Link from "next/link";
import { getAllPortfolioImages } from "@/lib/data";
import { PortfolioGallery } from "@/components/portfolio/portfolio-gallery";
import { PageHero } from "@/components/layout/page-hero";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Portfolio",
  description:
    "Browse AGK's visual archive of completed and ongoing architectural developments, bespoke interiors, and landscaped grounds.",
};

export const revalidate = 60;

export default async function PortfolioPage() {
  const items = await getAllPortfolioImages();

  return (
    <>
      <PageHero
        eyebrow="Gallery"
        title="Portfolio"
        subtitle="A visual archive of completed and ongoing developments across our global markets."
        imageAlt="AGK Architectural Portfolio"
      />

      <section className="py-16 sm:py-20">
        <div className="agk-container">
          <PortfolioGallery items={items} />
        </div>
      </section>

      <section className="bg-black py-16 text-center text-white">
        <div className="agk-container-narrow max-w-2xl">
          <h2 className="font-serif text-3xl font-bold text-white mb-4">
            Explore Full Project Specifications
          </h2>
          <p className="text-white/75 mb-7">
            View complete development profiles or reach out to discuss a private commission.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button
              asChild
              size="lg"
              className="bg-white text-black border-white hover:bg-[#f1f1f1]"
            >
              <Link href="/projects">View All Projects</Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/contact">Contact Us</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
