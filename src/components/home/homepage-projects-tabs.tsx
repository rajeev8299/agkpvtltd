"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { PublicProjectDTO } from "@/lib/baseline-data";
import { ProjectCard } from "@/components/projects/project-card";
import { cn } from "@/lib/utils";

interface HomepageProjectsTabsProps {
  featured: PublicProjectDTO[];
  ongoing: PublicProjectDTO[];
  upcoming: PublicProjectDTO[];
  completed: PublicProjectDTO[];
}

type StageTab = "featured" | "ongoing" | "upcoming" | "completed";

const TAB_CONFIG: Array<{ key: StageTab; label: string; href: string }> = [
  { key: "featured", label: "Featured", href: "/projects" },
  { key: "ongoing", label: "Ongoing", href: "/projects/ongoing" },
  { key: "upcoming", label: "Upcoming", href: "/projects/upcoming" },
  { key: "completed", label: "Completed", href: "/projects/completed" },
];

export function HomepageProjectsTabs({
  featured,
  ongoing,
  upcoming,
  completed,
}: HomepageProjectsTabsProps) {
  const [active, setActive] = React.useState<StageTab>("featured");

  const itemsMap: Record<StageTab, PublicProjectDTO[]> = {
    featured,
    ongoing,
    upcoming,
    completed,
  };

  const currentItems = itemsMap[active];
  const currentTab = TAB_CONFIG.find((t) => t.key === active) ?? TAB_CONFIG[0]!;

  return (
    <div>
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
        <div>
          <span className="agk-eyebrow mb-2">Portfolio</span>
          <h2 className="agk-h2 font-bold text-navy-950">
            Signature Developments
          </h2>
          <p className="mt-2 text-sm sm:text-base text-ink-500">
            Curated residential, commercial, and mixed-use landmarks.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {TAB_CONFIG.map((tab) => (
            <button
              key={tab.key}
              type="button"
              onClick={() => setActive(tab.key)}
              className={cn(
                "rounded-lg px-4 py-2 text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer",
                active === tab.key
                  ? "bg-black text-white border border-black"
                  : "border border-[#d4d4d4] bg-white text-black hover:bg-cream-200"
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
        {currentItems.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>

      <div className="mt-10 flex justify-end">
        <Link
          href={currentTab.href}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy-900 hover:text-gold-600 transition-colors"
        >
          View All {currentTab.label} Projects
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}
