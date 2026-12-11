"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { AlertCircle, BarChart3, Calendar, ExternalLink, Info, TrendingUp } from "lucide-react";
import {
  ALL_TIMELINE_YEARS,
  BUSINESS_STANDARD_SOURCE,
  getMetricSeries2000To2026,
  H1_COMPARISON_METRICS,
  HOUSING_COM_SOURCE,
  MONTHS_LIST,
  NIUA_URBAN_INDIA_SOURCE,
  VARANASI_H1_DATA,
  type ChartMetricKey,
} from "@/lib/varanasi-market-data";
import { cn } from "@/lib/utils";

type RangeView = "2000-2026" | "historical-decadal" | "latest-2020-2026";

interface MetricMeta {
  key: ChartMetricKey;
  tabLabel: string;
  axisLabel: string;
  yMax: number;
  ticks: number[];
  sourceName: string;
  sourceUrl: string;
  methodologyNote: string;
  formatTick: (v: number) => string;
  formatValue: (v: number) => string;
}

const METRIC_META: Record<ChartMetricKey, MetricMeta> = {
  land: {
    key: "land",
    tabLabel: "Built-up Land (Ha)",
    axisLabel: "Built-up Land Expansion (Hectares)",
    yMax: 12000,
    ticks: [0, 3000, 6000, 9000, 12000],
    sourceName: NIUA_URBAN_INDIA_SOURCE.name,
    sourceUrl: NIUA_URBAN_INDIA_SOURCE.url,
    methodologyNote:
      "Geospatial Landsat measurements of Varanasi built-up land (hectares) for 2000, 2010, and 2020. Distinct from property prices or housing demand.",
    formatTick: (v) => (v === 0 ? "0" : `${(v / 1000).toFixed(0)}k`),
    formatValue: (v) => `${v.toLocaleString("en-IN")} Ha`,
  },
  investment: {
    key: "investment",
    tabLabel: "Investment (₹ Cr)",
    axisLabel: "Real Estate Investment (₹ Crore, H1)",
    yMax: 1000,
    ticks: [0, 250, 500, 750, 1000],
    sourceName: `${BUSINESS_STANDARD_SOURCE.name} (${BUSINESS_STANDARD_SOURCE.published})`,
    sourceUrl: BUSINESS_STANDARD_SOURCE.url,
    methodologyNote:
      "Verified half-year formal developer capital inflows for H1 2025 (₹205.09 Cr) and H1 2026 (₹943.99 Cr, +360%). Not full-year totals.",
    formatTick: (v) => `₹${v}`,
    formatValue: (v) => `₹${v.toFixed(2)} Cr`,
  },
  price: {
    key: "price",
    tabLabel: "Property Prices (₹/sq.ft.)",
    axisLabel: "Average Property Price Rate (₹ / sq. ft.)",
    yMax: 10000,
    ticks: [0, 2500, 5000, 7500, 10000],
    sourceName: HOUSING_COM_SOURCE.name,
    sourceUrl: HOUSING_COM_SOURCE.url,
    methodologyNote:
      "Housing.com listing trend benchmarks (late-2025 ~₹5,800 to 2026 city avg ₹7,637/sq. ft.; ~5.5%–7.5% YoY appreciation). RBI HPI & NHB RESIDEX exclude Varanasi.",
    formatTick: (v) => (v === 0 ? "0" : `₹${(v / 1000).toFixed(1)}k`),
    formatValue: (v) => `₹${v.toLocaleString("en-IN")} / sq. ft.`,
  },
  units: {
    key: "units",
    tabLabel: "Housing Units",
    axisLabel: "Housing Development (Units Launched, H1)",
    yMax: 800,
    ticks: [0, 200, 400, 600, 800],
    sourceName: `${BUSINESS_STANDARD_SOURCE.name} (${BUSINESS_STANDARD_SOURCE.published})`,
    sourceUrl: BUSINESS_STANDARD_SOURCE.url,
    methodologyNote:
      "Formal residential unit launches for H1 2025 (355 units) and H1 2026 (708 units, +99%). Distinct from secondary market demand.",
    formatTick: (v) => `${v}`,
    formatValue: (v) => `${v.toLocaleString("en-IN")} Units`,
  },
};

function subscribeReducedMotion(cb: () => void): () => void {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return () => {};
  }
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}

function getReducedMotionSnapshot(): boolean {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return false;
  }
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

const MAJOR_AXIS_YEARS = new Set([2000, 2005, 2010, 2015, 2020, 2025, 2026]);

export function VaranasiGrowthChart() {
  const [activeMetric, setActiveMetric] = React.useState<ChartMetricKey>("land");
  const [rangeView, setRangeView] = React.useState<RangeView>("2000-2026");
  const [inspectedYear, setInspectedYear] = React.useState<number>(2020);
  const [selectedMonth, setSelectedMonth] = React.useState<string>("annual-or-h1");
  const [hoveredYear, setHoveredYear] = React.useState<number | null>(null);

  const prefersReduced = React.useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    () => false
  );

  const meta = METRIC_META[activeMetric];
  const fullSeries = React.useMemo(() => getMetricSeries2000To2026(activeMetric), [activeMetric]);

  const visibleSeries = React.useMemo(() => {
    if (rangeView === "historical-decadal") {
      return fullSeries.filter((pt) => pt.year === 2000 || pt.year === 2010 || pt.year === 2020);
    }
    if (rangeView === "latest-2020-2026") {
      return fullSeries.filter((pt) => pt.year >= 2020);
    }
    return fullSeries;
  }, [fullSeries, rangeView]);

  const activeYearForReadout = hoveredYear ?? inspectedYear;
  const activePoint =
    fullSeries.find((pt) => pt.year === activeYearForReadout) ??
    fullSeries[fullSeries.length - 1]!;

  const isMonthSelected = selectedMonth !== "annual-or-h1";

  const handleMetricChange = (next: ChartMetricKey) => {
    setActiveMetric(next);
    setHoveredYear(null);
    if (next === "land") {
      setInspectedYear(2020);
    } else {
      setInspectedYear(2026);
    }
  };

  return (
    <div className="space-y-6">
      {/* 4 Summary Statistic Cards Directly Above the Graph */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <div className="rounded-lg border border-line bg-white p-5 shadow-sm flex flex-col justify-between">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-wider text-ink-500">
              Historical Built-up Land
            </p>
            <p className="mt-1.5 font-sans text-xl sm:text-2xl font-bold text-black">
              4,044.69 → 9,571.59 Ha
            </p>
            <p className="text-xs text-ink-700 mt-1">
              +{H1_COMPARISON_METRICS.landGrowth2000To2020Pct}% urban footprint (2000–2020)
            </p>
          </div>
          <p className="mt-3 pt-2.5 border-t border-line text-[11px] text-ink-500">
            Period: 2000, 2010, 2020 · NIUA / Urban India (2022)
          </p>
        </div>

        <div className="rounded-lg border border-line bg-white p-5 shadow-sm flex flex-col justify-between">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-wider text-ink-500">
              Latest Verified Investment
            </p>
            <p className="mt-1.5 font-sans text-xl sm:text-2xl font-bold text-black">
              ₹{VARANASI_H1_DATA["2026"].investmentCrore.toFixed(2)} Cr
            </p>
            <p className="text-xs text-ink-700 mt-1">
              Up ~{H1_COMPARISON_METRICS.investmentGrowthPct}% vs ₹
              {VARANASI_H1_DATA["2025"].investmentCrore.toFixed(2)} Cr (H1 2025)
            </p>
          </div>
          <p className="mt-3 pt-2.5 border-t border-line text-[11px] text-ink-500">
            Period: H1 2026 (Jan–Jun) · Business Standard (Aug 2026)
          </p>
        </div>

        <div className="rounded-lg border border-line bg-white p-5 shadow-sm flex flex-col justify-between">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-wider text-ink-500">
              Latest Avg. Property Price
            </p>
            <p className="mt-1.5 font-sans text-xl sm:text-2xl font-bold text-black">
              ₹7,637 / sq. ft.
            </p>
            <p className="text-xs text-ink-700 mt-1">
              ~5.5%–7.5% YoY price index rise
            </p>
          </div>
          <p className="mt-3 pt-2.5 border-t border-line text-[11px] text-ink-500">
            Period: 2026 City Index · Housing.com Trends
          </p>
        </div>

        <div className="rounded-lg border border-line bg-white p-5 shadow-sm flex flex-col justify-between">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-wider text-ink-500">
              Latest Housing Supply
            </p>
            <p className="mt-1.5 font-sans text-xl sm:text-2xl font-bold text-black">
              {VARANASI_H1_DATA["2026"].housingUnits} Units
            </p>
            <p className="text-xs text-ink-700 mt-1">
              Across {VARANASI_H1_DATA["2026"].projectsCount} projects (+
              {H1_COMPARISON_METRICS.housingUnitGrowthPct}% vs H1 2025)
            </p>
          </div>
          <p className="mt-3 pt-2.5 border-t border-line text-[11px] text-ink-500">
            Period: H1 2026 (Jan–Jun) · Business Standard (Aug 2026)
          </p>
        </div>
      </div>

      {/* Main Analytics Panel */}
      <div className="rounded-lg border border-line bg-white p-5 sm:p-8 shadow-sm">
        {/* Header & 4-Metric Selector */}
        <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-5 pb-6 border-b border-line">
          <div>
            <span className="agk-eyebrow mb-1.5">2000–2026 Multi-Indicator Timeline</span>
            <h2 className="agk-h2 font-bold text-black flex items-center gap-2.5">
              <BarChart3 className="h-6 w-6 text-black shrink-0" />
              <span>Varanasi Real Estate &amp; Urban Growth (2000–2026)</span>
            </h2>
            <p className="agk-prose text-xs sm:text-sm text-ink-500 mt-1">
              {meta.methodologyNote}
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Select Varanasi market indicator"
            className="flex flex-wrap gap-2 shrink-0"
          >
            {(["land", "investment", "price", "units"] as const).map((key) => {
              const item = METRIC_META[key];
              const isSelected = activeMetric === key;
              return (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => handleMetricChange(key)}
                  className={cn(
                    "rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer",
                    isSelected
                      ? "bg-black text-white border border-black"
                      : "border border-[#d4d4d4] bg-white text-black hover:bg-cream-200"
                  )}
                >
                  {item.tabLabel}
                </button>
              );
            })}
          </div>
        </div>

        {/* Range Filter, Individual Year Inspector (2000-2026), and Month Selector */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 py-5 border-b border-line items-end">
          <div className="md:col-span-6 min-w-0">
            <span className="mb-2 flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-ink-500">
              <Calendar className="h-3.5 w-3.5 text-black" />
              Historical / Latest Range Selector
            </span>
            <div className="flex flex-wrap gap-2">
              {[
                { id: "2000-2026" as const, label: "All Years (2000–2026)" },
                { id: "historical-decadal" as const, label: "Historical Land (2000, 2010, 2020)" },
                { id: "latest-2020-2026" as const, label: "Latest Window (2020–2026)" },
              ].map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setRangeView(opt.id)}
                  className={cn(
                    "rounded-lg px-3 py-2 text-xs font-semibold transition-colors cursor-pointer",
                    rangeView === opt.id
                      ? "bg-black text-white border border-black"
                      : "border border-[#d4d4d4] bg-white text-black hover:bg-cream-200"
                  )}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div className="md:col-span-3 min-w-0">
            <label
              htmlFor="varanasi-year-inspector"
              className="mb-2 block text-[11px] font-bold uppercase tracking-wider text-ink-500"
            >
              Inspect Year (2000–2026)
            </label>
            <select
              id="varanasi-year-inspector"
              value={inspectedYear}
              onChange={(e) => {
                setInspectedYear(Number(e.target.value));
                setHoveredYear(null);
              }}
              className="w-full h-11 rounded-lg border border-line bg-white px-3 text-sm text-black focus:border-black focus:outline-none focus:ring-1 focus:ring-black cursor-pointer"
            >
              {ALL_TIMELINE_YEARS.map((y) => {
                const pt = fullSeries.find((p) => p.year === y);
                return (
                  <option key={y} value={y}>
                    {y} {pt?.value !== null ? `— ${meta.formatValue(pt!.value)}` : "— Data unavailable"}
                  </option>
                );
              })}
            </select>
          </div>

          <div className="md:col-span-3 min-w-0">
            <label
              htmlFor="varanasi-month-selector"
              className="mb-2 flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-ink-500"
            >
              <TrendingUp className="h-3.5 w-3.5 text-black" />
              Month Filter
            </label>
            <select
              id="varanasi-month-selector"
              value={selectedMonth}
              onChange={(e) => setSelectedMonth(e.target.value)}
              className="w-full h-11 rounded-lg border border-line bg-white px-3 text-sm text-black focus:border-black focus:outline-none focus:ring-1 focus:ring-black cursor-pointer"
            >
              <option value="annual-or-h1">Reported Period Summary (Recommended)</option>
              {MONTHS_LIST.map((m) => (
                <option key={m} value={m}>
                  {m}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Monthly Unavailability Transparency Banner */}
        {isMonthSelected && (
          <div
            role="status"
            className="mt-5 flex items-start gap-3 rounded-lg border border-black/25 bg-cream-100 p-4 text-xs sm:text-sm text-black"
          >
            <AlertCircle className="h-4 w-4 shrink-0 mt-0.5 text-black" />
            <div>
              <p className="font-semibold">
                Monthly data unavailable — Selected: {selectedMonth} ({activePoint.year})
              </p>
              <p className="mt-1 text-ink-700 leading-relaxed">
                Public NIUA decadal studies and Business Standard / PropEquity H1 disclosures do not
                publish disaggregated monthly records. Rather than fabricating monthly figures, the
                chart preserves verified period records below.
              </p>
            </div>
          </div>
        )}

        {/* Active Year / Hover Inspector Banner */}
        <div
          aria-live="polite"
          className="mt-5 rounded-lg border border-line bg-cream-100 px-4 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs"
        >
          <div className="flex items-start sm:items-center gap-2.5 min-w-0">
            <Info className="h-4 w-4 shrink-0 mt-0.5 sm:mt-0 text-black" />
            <div className="min-w-0">
              <p className="font-bold text-black">
                {activePoint.year} ({activePoint.periodTag}):{" "}
                {activePoint.value !== null ? meta.formatValue(activePoint.value) : "Data unavailable"}
              </p>
              <p className="text-ink-700 mt-0.5">{activePoint.note}</p>
            </div>
          </div>
          {activePoint.sourceUrl && (
            <a
              href={activePoint.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-semibold text-black hover:underline shrink-0"
            >
              Verify Source
              <ExternalLink className="h-3 w-3 shrink-0" />
            </a>
          )}
        </div>

        {/* Slim Animated 2000–2026 Bar Chart Canvas */}
        <div className="mt-6 rounded-lg border border-line bg-white p-4 sm:p-6">
          {/* Legend */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <div>
              <p className="text-sm font-bold text-black">{meta.axisLabel}</p>
              <p className="text-xs text-ink-500">
                Timeline: {visibleSeries[0]?.year}–{visibleSeries[visibleSeries.length - 1]?.year}{" "}
                ({visibleSeries.length} periods shown) · Click or hover any year to inspect
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 text-xs text-ink-700">
              <span className="inline-flex items-center gap-1.5">
                <span className="h-3 w-1.5 rounded-xs bg-black inline-block" aria-hidden="true" />
                Verified Data Point
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-3 w-1.5 rounded-xs bg-[#525252] inline-block" aria-hidden="true" />
                Inspected / Selected
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-0.5 w-3 bg-[#d4d4d4] inline-block" aria-hidden="true" />
                Data Unavailable
              </span>
            </div>
          </div>

          <div className="flex gap-2 sm:gap-4 pt-6">
            {/* Fixed Y-Axis Column */}
            <div
              aria-hidden="true"
              className="flex flex-col-reverse justify-between h-60 sm:h-72 text-[11px] font-medium text-ink-500 text-right shrink-0 select-none w-10 sm:w-14"
            >
              {meta.ticks.map((tick) => (
                <span key={tick} className="leading-none">
                  {meta.formatTick(tick)}
                </span>
              ))}
            </div>

            {/* Horizontally Scrollable Plot Container on Small Phones; Full Width on Desktop */}
            <div className="flex-1 min-w-0 overflow-x-auto pb-2">
              <div
                className={cn(
                  "relative",
                  rangeView === "2000-2026" ? "min-w-[660px] lg:min-w-full" : "w-full"
                )}
              >
                {/* Plot Area */}
                <div className="relative h-60 sm:h-72">
                  {/* Subtle Horizontal Grid Lines */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 flex flex-col-reverse justify-between pointer-events-none"
                  >
                    {meta.ticks.map((tick) => (
                      <div key={tick} className="w-full border-t border-dashed border-line" />
                    ))}
                  </div>

                  {/* Slim Vertical Bars */}
                  <div
                    className="relative z-10 h-full grid items-end gap-1 sm:gap-1.5 px-1"
                    style={{
                      gridTemplateColumns: `repeat(${visibleSeries.length}, minmax(0, 1fr))`,
                    }}
                  >
                    {visibleSeries.map((pt, idx) => {
                      const hasValue = pt.value !== null;
                      const pctHeight = hasValue
                        ? Math.max(4, Math.min(100, (pt.value! / meta.yMax) * 100))
                        : 0;
                      const isInspected = pt.year === activeYearForReadout;
                      const isTooltipVisible = hoveredYear === pt.year;

                      return (
                        <div
                          key={`${activeMetric}-${rangeView}-${pt.year}`}
                          className="relative h-full flex items-end justify-center group"
                        >
                          <button
                            type="button"
                            aria-label={`${pt.year} ${meta.axisLabel}: ${
                              hasValue ? meta.formatValue(pt.value!) : "Data unavailable"
                            }`}
                            onMouseEnter={() => setHoveredYear(pt.year)}
                            onMouseLeave={() => setHoveredYear(null)}
                            onFocus={() => setHoveredYear(pt.year)}
                            onBlur={() => setHoveredYear(null)}
                            onClick={() => {
                              setInspectedYear(pt.year);
                              setHoveredYear(pt.year);
                            }}
                            className="relative w-full h-full flex items-end justify-center cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-black rounded-sm"
                          >
                            {hasValue ? (
                              <motion.span
                                initial={
                                  prefersReduced
                                    ? { height: `${pctHeight}%` }
                                    : { height: "0%" }
                                }
                                animate={{ height: `${pctHeight}%` }}
                                transition={
                                  prefersReduced
                                    ? { duration: 0 }
                                    : {
                                        duration: 0.55,
                                        delay: Math.min(idx * 0.014, 0.35),
                                        ease: [0.22, 1, 0.36, 1],
                                      }
                                }
                                className={cn(
                                  "block rounded-t-[3px] transition-colors",
                                  rangeView === "2000-2026"
                                    ? "w-[7px] sm:w-[9px] lg:w-[11px] xl:w-[13px]"
                                    : "w-3 sm:w-4 lg:w-5",
                                  isInspected
                                    ? "bg-[#404040] ring-1 ring-black ring-offset-1"
                                    : "bg-black group-hover:bg-[#333333]"
                                )}
                              />
                            ) : (
                              <span
                                className={cn(
                                  "block h-[3px] rounded-xs transition-colors",
                                  rangeView === "2000-2026"
                                    ? "w-[7px] sm:w-[9px] lg:w-[11px]"
                                    : "w-3 sm:w-4",
                                  isInspected
                                    ? "bg-black"
                                    : "bg-[#d4d4d4] group-hover:bg-[#737373]"
                                )}
                              />
                            )}

                            {/* Value badge directly above verified bars on slim timeline */}
                            {hasValue && (
                              <span
                                style={{ bottom: `calc(${pctHeight}% + 6px)` }}
                                className="pointer-events-none absolute left-1/2 -translate-x-1/2 whitespace-nowrap text-[9px] sm:text-[10px] font-bold text-black bg-white/90 px-1 rounded-xs"
                              >
                                {activeMetric === "land"
                                  ? `${Math.round(pt.value!).toLocaleString("en-IN")}`
                                  : activeMetric === "investment"
                                  ? `₹${Math.round(pt.value!)}`
                                  : activeMetric === "price"
                                  ? `₹${pt.value!.toLocaleString("en-IN")}`
                                  : `${pt.value}`}
                              </span>
                            )}
                          </button>

                          {/* Floating Hover / Focus Tooltip */}
                          {isTooltipVisible && (
                            <div
                              role="tooltip"
                              className={cn(
                                "pointer-events-none absolute bottom-[calc(100%+4px)] z-30 w-max max-w-[230px] rounded-lg border border-black bg-black px-3 py-2 text-left text-[11px] text-white shadow-xl",
                                idx <= 2
                                  ? "left-0"
                                  : idx >= visibleSeries.length - 3
                                  ? "right-0"
                                  : "left-1/2 -translate-x-1/2"
                              )}
                            >
                              <p className="font-bold">
                                {pt.year} ({pt.periodTag})
                              </p>
                              <p className="text-white/90">
                                {hasValue ? meta.formatValue(pt.value!) : "Data unavailable"}
                              </p>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* X-Axis Year Labels */}
                <div
                  className="mt-2 border-t border-line pt-2 grid gap-1 sm:gap-1.5 px-1"
                  style={{
                    gridTemplateColumns: `repeat(${visibleSeries.length}, minmax(0, 1fr))`,
                  }}
                >
                  {visibleSeries.map((pt) => {
                    const showFull =
                      rangeView !== "2000-2026" ||
                      MAJOR_AXIS_YEARS.has(pt.year) ||
                      pt.value !== null;
                    const isSelected = pt.year === activeYearForReadout;
                    return (
                      <div key={`x-${pt.year}`} className="text-center">
                        <span
                          className={cn(
                            "block text-[10px] leading-none",
                            showFull
                              ? isSelected
                                ? "font-bold text-black"
                                : "font-semibold text-black"
                              : "text-[#a3a3a3] font-normal hidden sm:block"
                          )}
                        >
                          {showFull ? pt.year : `'${String(pt.year).slice(-2)}`}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Axis Captions + Primary Source Footer */}
          <div className="mt-4 pt-4 border-t border-line flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-ink-500">
            <span>
              Y-Axis: {meta.axisLabel} · X-Axis: Calendar Years (2000–2026)
            </span>
            <a
              href={meta.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-semibold text-black hover:underline"
            >
              Source: {meta.sourceName}
              <ExternalLink className="h-3 w-3 shrink-0" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
