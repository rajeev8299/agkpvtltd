"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

export interface PortfolioItem {
  id: string;
  url: string;
  altText: string;
  caption: string;
  category: string;
  projectTitle: string;
  projectSlug: string;
  projectCategoryName: string;
}

const FILTERS = [
  { key: "all", label: "All" },
  { key: "exterior", label: "Architecture" },
  { key: "interior", label: "Interiors" },
  { key: "landscape", label: "Landscape" },
];

export function PortfolioGallery({ items }: { items: PortfolioItem[] }) {
  const [filter, setFilter] = React.useState("all");

  const filtered =
    filter === "all" ? items : items.filter((item) => item.category === filter);

  return (
    <div>
      <div className="flex flex-wrap gap-2 mb-10">
        {FILTERS.map((f) => (
          <button
            key={f.key}
            type="button"
            onClick={() => setFilter(f.key)}
            className={cn(
              "rounded-lg px-4 py-2 text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer",
              filter === f.key
                ? "bg-black text-white border border-black"
                : "border border-[#d4d4d4] bg-white text-black hover:bg-cream-200"
            )}
          >
            {f.label}
          </button>
        ))}
      </div>

      <div className="agk-auto-grid">
        {filtered.map((item) => (
          <Link
            key={item.id}
            href={`/projects/${item.projectSlug}`}
            className="agk-card-container group overflow-hidden rounded-lg border border-line bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
          >
            <div className="relative aspect-[4/3] w-full bg-[#171717] overflow-hidden">
              <Image
                src={item.url}
                alt={item.altText}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div className="p-6">
              <span className="text-[11px] font-bold uppercase tracking-wider text-gold-600">
                {item.projectCategoryName} · {item.category}
              </span>
              <h3 className="font-serif text-xl font-bold text-navy-950 mt-1 group-hover:text-gold-600">
                {item.projectTitle}
              </h3>
              <p className="text-sm text-ink-700 mt-1.5">{item.caption}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
