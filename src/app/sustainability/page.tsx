import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Building2, Droplets, Leaf, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHero } from "@/components/layout/page-hero";

export const metadata: Metadata = {
  title: "Sustainability",
  description:
    "AGK's commitment to sustainable architecture, responsible sourcing, and Net Zero by 2035.",
};

export default function SustainabilityPage() {
  const pillars = [
    {
      icon: Sun,
      title: "Energy Efficiency",
      description:
        "Passive design and high-performance building envelopes reduce operational energy demand.",
    },
    {
      icon: Droplets,
      title: "Water Stewardship",
      description:
        "Rainwater harvesting and greywater recycling reduce reliance on municipal supply.",
    },
    {
      icon: Leaf,
      title: "Responsible Materials",
      description:
        "Low-carbon, responsibly sourced materials are prioritized across every build.",
    },
    {
      icon: Building2,
      title: "Community Integration",
      description:
        "Developments are designed to enrich, not disrupt, the communities that surround them.",
    },
  ];

  return (
    <>
      <PageHero
        eyebrow="Responsible Development"
        title="Sustainability"
        subtitle="Building for generations means building responsibly. Sustainability is engineered into every AGK development."
        imageAlt="AGK Sustainable Development"
      />

      <section className="py-16 sm:py-20">
        <div className="agk-container grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="agk-eyebrow mb-2">Our Commitment</span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-navy-950 mb-5">
              Prestige Without Compromise
            </h2>
            <p className="text-ink-700 leading-relaxed mb-4">
              We believe architectural prestige and environmental responsibility are not competing
              priorities. Every AGK development is designed to minimize embodied carbon, reduce
              operational energy demand, and integrate thoughtfully with its natural surroundings.
            </p>
            <p className="text-ink-700 leading-relaxed">
              From material sourcing to end-of-life planning, our sustainability framework is
              applied consistently across our residential, commercial, and mixed-use portfolio.
            </p>
          </div>

          <div className="relative aspect-[4/3] lg:aspect-[5/4] w-full rounded-lg overflow-hidden shadow-xl">
            <Image
              src="https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?auto=format&fit=crop&w=1000&q=80"
              alt="Net Zero by 2035 renewable architecture"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 text-white">
              <h3 className="font-serif text-2xl font-bold text-white">Net Zero by 2035</h3>
              <p className="text-sm text-white/80 mt-1">
                Our portfolio-wide commitment to operational carbon neutrality.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-black py-16 sm:py-20 text-white">
        <div className="agk-container">
          <div className="max-w-2xl mb-12">
            <span className="agk-eyebrow mb-2 text-white/70">Our Framework</span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white">
              Four Pillars of Sustainable Design
            </h2>
            <p className="mt-2 text-white/70">
              The foundations that guide every masterplan, from first sketch to final handover.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {pillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="rounded-lg border border-white/15 bg-[#171717] p-7"
                >
                  <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-lg bg-white/10 text-white">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-serif text-xl font-bold text-white mb-2">{pillar.title}</h3>
                  <p className="text-sm text-white/70 leading-relaxed">{pillar.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-cream-100 py-16 border-b border-line">
        <div className="agk-container grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
          <div>
            <p className="font-serif text-4xl font-bold text-black">42%</p>
            <p className="mt-2 text-xs uppercase tracking-widest text-ink-500">
              Avg. Energy Reduction
            </p>
          </div>
          <div>
            <p className="font-serif text-4xl font-bold text-black">18</p>
            <p className="mt-2 text-xs uppercase tracking-widest text-ink-500">
              LEED Certified Projects
            </p>
          </div>
          <div>
            <p className="font-serif text-4xl font-bold text-black">65%</p>
            <p className="mt-2 text-xs uppercase tracking-widest text-ink-500">
              Recycled / Low-Carbon Materials
            </p>
          </div>
          <div>
            <p className="font-serif text-4xl font-bold text-black">2035</p>
            <p className="mt-2 text-xs uppercase tracking-widest text-ink-500">
              Net Zero Target Year
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#171717] py-16 text-center text-white">
        <div className="agk-container max-w-2xl">
          <h2 className="font-serif text-3xl font-bold text-white mb-4">
            Learn More About Our Approach
          </h2>
          <p className="text-white/75 mb-7">
            Request our sustainability briefing or speak directly with our development team.
          </p>
          <Button
            asChild
            size="lg"
            className="bg-white text-black border-white hover:bg-[#f1f1f1]"
          >
            <Link href="/contact">Contact Us</Link>
          </Button>
        </div>
      </section>
    </>
  );
}
