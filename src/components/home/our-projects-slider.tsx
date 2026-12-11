"use client";

import * as React from "react";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import type { PublicProjectDTO } from "@/lib/baseline-data";
import { ProjectCard } from "@/components/projects/project-card";
import { SmoothLink } from "@/components/navigation/smooth-link";
import { cn } from "@/lib/utils";

interface OurProjectsSliderProps {
  ongoing: PublicProjectDTO[];
  upcoming: PublicProjectDTO[];
}

type ProjectStageCategory = "ONGOING" | "UPCOMING";

function subscribeViewport(cb: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  window.addEventListener("resize", cb, { passive: true });
  return () => window.removeEventListener("resize", cb);
}

function getSlidesPerViewSnapshot(): number {
  if (typeof window === "undefined") return 3;
  const w = window.innerWidth;
  if (w < 640) return 1;
  if (w < 1024) return 2;
  return 3;
}

export function OurProjectsSlider({ ongoing, upcoming }: OurProjectsSliderProps) {
  const [activeCategory, setActiveCategory] = React.useState<ProjectStageCategory>("ONGOING");
  const [slideIndex, setSlideIndex] = React.useState(0);

  const slidesPerView = React.useSyncExternalStore(
    subscribeViewport,
    getSlidesPerViewSnapshot,
    () => 3
  );

  // Deduplicate records by project ID and keep strict status isolation
  const cleanOngoing = React.useMemo(() => {
    const map = new Map<string, PublicProjectDTO>();
    for (const p of ongoing) {
      if (p.status === "ONGOING" && !map.has(p.id)) map.set(p.id, p);
    }
    return Array.from(map.values());
  }, [ongoing]);

  const cleanUpcoming = React.useMemo(() => {
    const map = new Map<string, PublicProjectDTO>();
    for (const p of upcoming) {
      if (p.status === "UPCOMING" && !map.has(p.id)) map.set(p.id, p);
    }
    return Array.from(map.values());
  }, [upcoming]);

  const items = activeCategory === "ONGOING" ? cleanOngoing : cleanUpcoming;
  const maxIndex = Math.max(0, items.length - slidesPerView);
  const clampedIndex = Math.min(slideIndex, maxIndex);
  const canSlide = items.length > slidesPerView;

  const touchStartX = React.useRef<number | null>(null);
  const touchStartY = React.useRef<number | null>(null);

  const handleCategorySwitch = (category: ProjectStageCategory) => {
    setActiveCategory(category);
    setSlideIndex(0);
  };

  const handlePrev = () => {
    if (!canSlide) return;
    setSlideIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  };

  const handleNext = () => {
    if (!canSlide) return;
    setSlideIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if (e.touches.length !== 1) return;
    touchStartX.current = e.touches[0]!.clientX;
    touchStartY.current = e.touches[0]!.clientY;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null || touchStartY.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const endY = e.changedTouches[0]?.clientY ?? touchStartY.current;
    const dx = touchStartX.current - endX;
    const dy = touchStartY.current - endY;
    touchStartX.current = null;
    touchStartY.current = null;

    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
      if (dx > 0) handleNext();
      else handlePrev();
    }
  };

  const categoryDescription =
    activeCategory === "ONGOING"
      ? "Ongoing Projects — Currently under development."
      : "Upcoming Projects — Planned or announced developments.";

  const categoryAllHref =
    activeCategory === "ONGOING" ? "/projects/ongoing" : "/projects/upcoming";

  const categoryAllLabel =
    activeCategory === "ONGOING" ? "View All Ongoing Projects" : "View All Upcoming Projects";

  const trackWidthPct = canSlide ? (items.length / slidesPerView) * 100 : 100;
  const itemWidthPct = canSlide ? 100 / items.length : 100 / slidesPerView;
  const translatePct = canSlide ? (clampedIndex * 100) / items.length : 0;

  return (
    <div>
      {/* Header & Category Tabs + Arrow Controls */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
        <div>
          <span className="agk-eyebrow mb-2">Portfolio Showcase</span>
          <h2 className="agk-h2 font-bold text-black">Our Projects</h2>
          <p className="mt-2 text-sm sm:text-base text-ink-500">
            Discover our ongoing developments and upcoming real estate opportunities.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-between sm:justify-end gap-3">
          {/* Two Unified Slider Category Filters */}
          <div
            role="tablist"
            aria-label="Project stage categories"
            className="flex flex-wrap items-center gap-2"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeCategory === "ONGOING"}
              onClick={() => handleCategorySwitch("ONGOING")}
              className={cn(
                "rounded-lg px-4 py-2 text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer",
                activeCategory === "ONGOING"
                  ? "bg-black text-white border border-black"
                  : "border border-[#d4d4d4] bg-white text-black hover:bg-cream-200"
              )}
            >
              Ongoing Projects ({cleanOngoing.length})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeCategory === "UPCOMING"}
              onClick={() => handleCategorySwitch("UPCOMING")}
              className={cn(
                "rounded-lg px-4 py-2 text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer",
                activeCategory === "UPCOMING"
                  ? "bg-black text-white border border-black"
                  : "border border-[#d4d4d4] bg-white text-black hover:bg-cream-200"
              )}
            >
              Upcoming Projects ({cleanUpcoming.length})
            </button>
          </div>

          {/* Previous / Next Navigation Arrows */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handlePrev}
              disabled={!canSlide}
              aria-label="Previous project slide"
              className={cn(
                "inline-flex h-11 w-11 items-center justify-center rounded-lg border transition-colors",
                canSlide
                  ? "border-[#d4d4d4] bg-white text-black hover:bg-cream-200 hover:border-black cursor-pointer"
                  : "border-line bg-cream-100 text-[#a3a3a3] cursor-not-allowed opacity-60"
              )}
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              disabled={!canSlide}
              aria-label="Next project slide"
              className={cn(
                "inline-flex h-11 w-11 items-center justify-center rounded-lg border transition-colors",
                canSlide
                  ? "border-[#d4d4d4] bg-white text-black hover:bg-cream-200 hover:border-black cursor-pointer"
                  : "border-line bg-cream-100 text-[#a3a3a3] cursor-not-allowed opacity-60"
              )}
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Category Stage Clarity Strip */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-2 text-xs text-ink-500">
        <span className="font-medium text-ink-700">{categoryDescription}</span>
        {canSlide && (
          <span>
            Showing {clampedIndex + 1}–{Math.min(clampedIndex + slidesPerView, items.length)} of{" "}
            {items.length}
          </span>
        )}
      </div>

      {/* Horizontal Carousel Track */}
      {items.length > 0 ? (
        <div
          role="region"
          aria-roledescription="carousel"
          aria-label="Our Projects slider"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="overflow-hidden -mx-3 px-0"
        >
          <div
            className="flex transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none will-change-transform"
            style={{
              width: `${trackWidthPct}%`,
              transform: `translate3d(-${translatePct}%, 0, 0)`,
            }}
          >
            {items.map((project) => (
              <div
                key={project.id}
                style={{ width: `${itemWidthPct}%` }}
                className="shrink-0 px-3 flex flex-col"
              >
                <div className="flex-1 flex flex-col [&>article]:flex-1">
                  <ProjectCard project={project} />
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="rounded-lg border border-dashed border-line bg-cream-100 p-10 text-center text-sm text-ink-700">
          No developments are currently listed under this stage.
        </div>
      )}

      {/* Pagination Dots + View All Link */}
      <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-1 min-h-[24px]">
          {canSlide &&
            Array.from({ length: maxIndex + 1 }, (_, dotIdx) => (
              <button
                key={`dot-${activeCategory}-${dotIdx}`}
                type="button"
                data-compact="true"
                aria-label={`Go to slide ${dotIdx + 1}`}
                aria-current={clampedIndex === dotIdx ? "true" : undefined}
                onClick={() => setSlideIndex(dotIdx)}
                className="inline-flex h-8 items-center px-1 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black rounded-md"
              >
                <span
                  className={cn(
                    "block h-2.5 rounded-full transition-all",
                    clampedIndex === dotIdx
                      ? "w-7 bg-black"
                      : "w-2.5 bg-[#d4d4d4] hover:bg-[#737373]"
                  )}
                />
              </button>
            ))}
        </div>

        <SmoothLink
          href={categoryAllHref}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-black hover:underline transition-colors"
        >
          {categoryAllLabel}
          <ArrowRight className="h-4 w-4" />
        </SmoothLink>
      </div>
    </div>
  );
}
