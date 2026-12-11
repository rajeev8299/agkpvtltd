"use client";

import * as React from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { RotateCcw, Search, SlidersHorizontal } from "lucide-react";
import { Input, Select } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

interface ProjectFiltersProps {
  categories: Array<{ id: string; name: string; slug: string }>;
  locations: Array<{ id: string; name: string; slug: string; city: string; country: string }>;
  lockedStatus?: "ONGOING" | "UPCOMING" | "COMPLETED";
  lockedCategorySlug?: string;
}

export function ProjectFilters({
  categories,
  locations,
  lockedStatus,
  lockedCategorySlug,
}: ProjectFiltersProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  // Derive selects directly from URL searchParams so external navigation never desyncs
  const urlSearch = searchParams.get("search") || "";
  const location = searchParams.get("location") || "all";
  const category = lockedCategorySlug || searchParams.get("category") || "all";
  const status = lockedStatus || searchParams.get("status") || "all";
  const minB = searchParams.get("minBudget");
  const maxB = searchParams.get("maxBudget");
  const budget =
    maxB === "1000000" && !minB
      ? "under-1m"
      : minB === "1000000" && maxB === "5000000"
      ? "1m-5m"
      : minB === "5000000" && !maxB
      ? "5m-plus"
      : "all";
  const minSize = searchParams.get("minSize") || "all";
  const sort = searchParams.get("sort") || "newest";

  const [search, setSearch] = React.useState(urlSearch);
  const [prevUrlSearch, setPrevUrlSearch] = React.useState(urlSearch);
  const timerRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);

  if (urlSearch !== prevUrlSearch) {
    setPrevUrlSearch(urlSearch);
    setSearch(urlSearch);
  }

  const applyFilters = React.useCallback(
    (overrides?: Partial<Record<string, string>>) => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
        timerRef.current = null;
      }

      const nextSearch = overrides?.search ?? search;
      const nextLoc = overrides?.location ?? location;
      const nextCat = lockedCategorySlug || overrides?.category || category;
      const nextStatus = lockedStatus || overrides?.status || status;
      const nextBudget = overrides?.budget ?? budget;
      const nextSize = overrides?.minSize ?? minSize;
      const nextSort = overrides?.sort ?? sort;

      const params = new URLSearchParams();
      if (nextSearch.trim()) params.set("search", nextSearch.trim());
      if (nextLoc !== "all") params.set("location", nextLoc);
      if (!lockedCategorySlug && nextCat !== "all") params.set("category", nextCat);
      if (!lockedStatus && nextStatus !== "all") params.set("status", nextStatus);
      if (nextBudget === "under-1m") {
        params.set("maxBudget", "1000000");
      } else if (nextBudget === "1m-5m") {
        params.set("minBudget", "1000000");
        params.set("maxBudget", "5000000");
      } else if (nextBudget === "5m-plus") {
        params.set("minBudget", "5000000");
      }
      if (nextSize !== "all") params.set("minSize", nextSize);
      if (nextSort !== "newest") params.set("sort", nextSort);

      const qs = params.toString();
      router.push(qs ? `${pathname}?${qs}` : pathname);
    },
    [
      budget,
      category,
      location,
      lockedCategorySlug,
      lockedStatus,
      minSize,
      pathname,
      router,
      search,
      sort,
      status,
    ]
  );

  const handleSearchChange = (value: string) => {
    setSearch(value);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      applyFilters({ search: value });
    }, 350);
  };

  React.useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const handleReset = () => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    setSearch("");
    router.push(pathname);
  };

  return (
    <div className="rounded-lg border border-line bg-cream-100 p-5 sm:p-6 mb-10">
      <div className="flex items-center justify-between gap-3 mb-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-black">
          <SlidersHorizontal className="h-4 w-4 text-black" />
          Filter &amp; Sort Developments
        </div>
        <button
          type="button"
          onClick={handleReset}
          className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-semibold text-ink-500 hover:bg-cream-200 hover:text-black cursor-pointer transition-colors"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Reset Filters
        </button>
      </div>

      <div className="agk-filter-grid">
        <div className="sm:col-span-2 lg:col-span-2 relative">
          <Search className="h-4 w-4 text-ink-500 absolute left-3 top-3.5 pointer-events-none" />
          <Input
            aria-label="Search developments"
            value={search}
            onChange={(e) => handleSearchChange(e.target.value)}
            placeholder="Search by name, keyword..."
            className="pl-9"
          />
        </div>

        <Select
          aria-label="Filter by location"
          value={location}
          onChange={(e) => applyFilters({ location: e.target.value })}
        >
          <option value="all">All Locations</option>
          {locations
            .filter((l) => l.slug !== "global-pending")
            .map((loc) => (
              <option key={loc.id} value={loc.slug}>
                {loc.city}
              </option>
            ))}
        </Select>

        {!lockedCategorySlug && (
          <Select
            aria-label="Filter by property category"
            value={category}
            onChange={(e) => applyFilters({ category: e.target.value })}
          >
            <option value="all">All Categories</option>
            {categories.map((cat) => (
              <option key={cat.id} value={cat.slug}>
                {cat.name}
              </option>
            ))}
          </Select>
        )}

        {!lockedStatus && (
          <Select
            aria-label="Filter by project status"
            value={status}
            onChange={(e) => applyFilters({ status: e.target.value })}
          >
            <option value="all">All Statuses</option>
            <option value="ONGOING">Ongoing</option>
            <option value="UPCOMING">Upcoming</option>
            <option value="COMPLETED">Completed</option>
          </Select>
        )}

        <Select
          aria-label="Filter by budget"
          value={budget}
          onChange={(e) => applyFilters({ budget: e.target.value })}
        >
          <option value="all">Any Budget</option>
          <option value="under-1m">Up to $1M</option>
          <option value="1m-5m">$1M – $5M</option>
          <option value="5m-plus">$5M+</option>
        </Select>

        <Select
          aria-label="Filter by property size"
          value={minSize}
          onChange={(e) => applyFilters({ minSize: e.target.value })}
        >
          <option value="all">Any Size</option>
          <option value="1500">1,500+ sq ft</option>
          <option value="3000">3,000+ sq ft</option>
          <option value="5000">5,000+ sq ft</option>
        </Select>

        <Select
          aria-label="Sort projects"
          value={sort}
          onChange={(e) => applyFilters({ sort: e.target.value })}
        >
          <option value="newest">Sort: Featured / Newest</option>
          <option value="title_asc">Sort: Name (A–Z)</option>
          <option value="price_asc">Sort: Price (Low–High)</option>
          <option value="price_desc">Sort: Price (High–Low)</option>
        </Select>
      </div>

      <div className="mt-3 flex justify-end sm:hidden">
        <Button type="button" size="sm" variant="navy" onClick={() => applyFilters()}>
          Apply
        </Button>
      </div>
    </div>
  );
}
