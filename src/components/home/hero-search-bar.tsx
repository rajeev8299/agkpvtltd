"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Select } from "@/components/ui/input";

interface HeroSearchBarProps {
  locations: Array<{ id: string; name: string; slug: string; city: string; country: string }>;
  categories: Array<{ id: string; name: string; slug: string }>;
}

export function HeroSearchBar({ locations, categories }: HeroSearchBarProps) {
  const router = useRouter();
  const [location, setLocation] = React.useState("all");
  const [category, setCategory] = React.useState("all");
  const [budget, setBudget] = React.useState("all");
  const [status, setStatus] = React.useState("all");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (location !== "all") params.set("location", location);
    if (category !== "all") params.set("category", category);
    if (status !== "all") params.set("status", status);
    if (budget === "under-1m") {
      params.set("maxBudget", "1000000");
    } else if (budget === "1m-5m") {
      params.set("minBudget", "1000000");
      params.set("maxBudget", "5000000");
    } else if (budget === "5m-plus") {
      params.set("minBudget", "5000000");
    }
    const qs = params.toString();
    router.push(qs ? `/projects?${qs}` : "/projects");
  };

  return (
    <form
      onSubmit={handleSearch}
      className="agk-card-container rounded-lg border border-line bg-white p-4 sm:p-6 shadow-xl mt-6 sm:-mt-10 lg:-mt-12 relative z-20"
      aria-label="Property Search"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 items-end">
        <div>
          <label className="mb-1.5 block text-[11px] font-bold uppercase tracking-wider text-ink-500">
            Location
          </label>
          <Select value={location} onChange={(e) => setLocation(e.target.value)}>
            <option value="all">All Locations</option>
            {locations
              .filter((l) => l.slug !== "global-pending")
              .map((loc) => (
                <option key={loc.id} value={loc.slug}>
                  {loc.city} ({loc.country})
                </option>
              ))}
          </Select>
        </div>

        <div>
          <label className="mb-1.5 block text-[11px] font-bold uppercase tracking-wider text-ink-500">
            Property Type
          </label>
          <Select value={category} onChange={(e) => setCategory(e.target.value)}>
            <option value="all">Residential &amp; Commercial</option>
            {categories.map((cat) => (
              <option key={cat.id} value={cat.slug}>
                {cat.name}
              </option>
            ))}
          </Select>
        </div>

        <div>
          <label className="mb-1.5 block text-[11px] font-bold uppercase tracking-wider text-ink-500">
            Project Stage
          </label>
          <Select value={status} onChange={(e) => setStatus(e.target.value)}>
            <option value="all">All Stages</option>
            <option value="ONGOING">Ongoing</option>
            <option value="UPCOMING">Upcoming</option>
            <option value="COMPLETED">Completed</option>
          </Select>
        </div>

        <div>
          <label className="mb-1.5 block text-[11px] font-bold uppercase tracking-wider text-ink-500">
            Budget Range
          </label>
          <Select value={budget} onChange={(e) => setBudget(e.target.value)}>
            <option value="all">Any / Upon Request</option>
            <option value="under-1m">Up to $1M</option>
            <option value="1m-5m">$1M – $5M</option>
            <option value="5m-plus">$5M+</option>
          </Select>
        </div>

        <Button
          type="submit"
          variant="navy"
          size="lg"
          className="w-full h-11 sm:col-span-2 lg:col-span-1"
        >
          <Search className="h-4 w-4" />
          Search Property
        </Button>
      </div>
    </form>
  );
}
