import type { Metadata } from "next";
import { ArrowRight, CalendarClock, ExternalLink, FileSpreadsheet, ShieldCheck } from "lucide-react";
import { PageHero } from "@/components/layout/page-hero";
import { SmoothLink } from "@/components/navigation/smooth-link";
import { Button } from "@/components/ui/button";
import { VaranasiGrowthChart } from "@/components/market/varanasi-growth-chart";
import {
  BUSINESS_STANDARD_SOURCE,
  H1_COMPARISON_METRICS,
  VARANASI_H1_DATA,
  VARANASI_MARKET_STATISTICS,
  VARANASI_MILESTONES,
} from "@/lib/varanasi-market-data";
import { getSiteUrl } from "@/lib/utils";

export function generateMetadata(): Metadata {
  const siteUrl = getSiteUrl();
  const title = "Varanasi Real Estate Market Growth";
  const description =
    "Tracking the growth of property investment, housing development, price indices, and infrastructure milestones in Varanasi with verified market data.";

  return {
    title,
    description,
    alternates: {
      canonical: `${siteUrl}/market-growth`,
    },
    openGraph: {
      title,
      description,
      url: `${siteUrl}/market-growth`,
      type: "article",
    },
  };
}

export default function VaranasiMarketGrowthPage() {
  const h125 = VARANASI_H1_DATA["2025"];
  const h126 = VARANASI_H1_DATA["2026"];

  return (
    <>
      <PageHero
        eyebrow="Varanasi Market Intelligence"
        title="Varanasi Real Estate Market Growth"
        subtitle="Tracking the growth of property investment, housing development and real estate opportunities in Varanasi."
        imageUrl="https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&w=1920&q=80"
        imageAlt="Varanasi ghats and urban skyline"
      />

      {/* 1. Main Interactive Animated Bar Chart */}
      <section className="py-14 sm:py-20 bg-cream-100 border-b border-line">
        <div className="agk-container">
          <VaranasiGrowthChart />
        </div>
      </section>

      {/* 2. Verified H1 2025 vs H1 2026 Comparison */}
      <section className="py-14 sm:py-20">
        <div className="agk-container">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <span className="agk-eyebrow mb-2">Half-Year Verified Benchmark</span>
              <h2 className="agk-h2 font-bold text-black">
                H1 2025 vs H1 2026 Comparison
              </h2>
              <p className="agk-prose text-sm sm:text-base text-ink-500 mt-2">
                All growth percentages below compare first-half figures (Jan–Jun 2025 versus Jan–Jun
                2026) and do not represent full-year annual totals.
              </p>
            </div>
            <a
              href={BUSINESS_STANDARD_SOURCE.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-black hover:underline shrink-0"
            >
              Read Business Standard Report (Aug 2026)
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <article className="rounded-lg border border-line bg-white p-6 shadow-sm flex flex-col justify-between">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-ink-500">
                  Real Estate Investment Growth
                </p>
                <p className="mt-2 font-sans text-3xl sm:text-4xl font-bold text-black">
                  ~{H1_COMPARISON_METRICS.investmentGrowthPct}%
                </p>
                <p className="mt-2 text-sm text-ink-700 leading-relaxed">
                  Reported half-year capital deployment increased from{" "}
                  <strong className="text-black">₹{h125.investmentCrore.toFixed(2)} crore</strong> in
                  H1 2025 to{" "}
                  <strong className="text-black">₹{h126.investmentCrore.toFixed(2)} crore</strong> in
                  H1 2026.
                </p>
              </div>
              <div className="mt-5 pt-4 border-t border-line text-xs text-ink-500">
                Comparison: H1 2025 vs H1 2026 (Not full-year) · Business Standard (Aug 2026)
              </div>
            </article>

            <article className="rounded-lg border border-line bg-white p-6 shadow-sm flex flex-col justify-between">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-ink-500">
                  Project Count Growth
                </p>
                <p className="mt-2 font-sans text-3xl sm:text-4xl font-bold text-black">
                  +{H1_COMPARISON_METRICS.projectCountGrowthPct}%
                </p>
                <p className="mt-2 text-sm text-ink-700 leading-relaxed">
                  Tracked organized new launches rose from{" "}
                  <strong className="text-black">{h125.projectsCount} projects</strong> in H1 2025
                  to <strong className="text-black">{h126.projectsCount} projects</strong> in H1
                  2026.
                </p>
              </div>
              <div className="mt-5 pt-4 border-t border-line text-xs text-ink-500">
                Comparison: H1 2025 vs H1 2026 (Not full-year) · Business Standard (Aug 2026)
              </div>
            </article>

            <article className="rounded-lg border border-line bg-white p-6 shadow-sm flex flex-col justify-between">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-ink-500">
                  Housing Unit Supply Growth
                </p>
                <p className="mt-2 font-sans text-3xl sm:text-4xl font-bold text-black">
                  ~{H1_COMPARISON_METRICS.housingUnitGrowthPct}%
                </p>
                <p className="mt-2 text-sm text-ink-700 leading-relaxed">
                  New residential unit launches expanded from{" "}
                  <strong className="text-black">{h125.housingUnits} units</strong> in H1 2025 to{" "}
                  <strong className="text-black">{h126.housingUnits} units</strong> in H1 2026.
                </p>
              </div>
              <div className="mt-5 pt-4 border-t border-line text-xs text-ink-500">
                Comparison: H1 2025 vs H1 2026 (Not full-year) · Business Standard (Aug 2026)
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* 3. Additional Verified Market Statistics */}
      <section className="py-14 sm:py-20 bg-cream-100 border-y border-line">
        <div className="agk-container">
          <div className="mb-10">
            <span className="agk-eyebrow mb-2">Distinct Market Indicators</span>
            <h2 className="agk-h2 font-bold text-black">
              Varanasi Key Real Estate Indicators
            </h2>
            <p className="agk-prose text-sm sm:text-base text-ink-500 mt-2">
              Investment inflow, developer project supply, unit volume, city price levels, and YoY
              price appreciation are reported separately with source and reporting period.
            </p>
          </div>

          <div className="agk-auto-grid">
            {VARANASI_MARKET_STATISTICS.map((stat) => (
              <article
                key={stat.id}
                className="rounded-lg border border-line bg-white p-6 flex flex-col justify-between shadow-sm"
              >
                <div>
                  <span className="inline-block rounded-md bg-cream-200 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-black">
                    {stat.categoryTag}
                  </span>
                  <h3 className="agk-h3 font-bold text-black mt-3">{stat.label}</h3>
                  <p className="mt-2 font-sans text-2xl sm:text-3xl font-bold text-black">
                    {stat.value}
                  </p>
                  <p className="mt-1.5 text-xs sm:text-sm font-medium text-ink-700">
                    {stat.comparisonNote}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-line space-y-1.5 text-xs text-ink-500">
                  <p>
                    <strong className="text-black">Period:</strong> {stat.measurementPeriod}
                  </p>
                  <p>
                    <strong className="text-black">Updated:</strong> {stat.lastUpdated}
                  </p>
                  <p>
                    <strong className="text-black">Source:</strong>{" "}
                    <a
                      href={stat.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline hover:text-black inline-flex items-center gap-1"
                    >
                      {stat.sourceName}
                      <ExternalLink className="h-3 w-3 shrink-0" />
                    </a>
                  </p>
                  <p className="pt-1 text-[11px] text-ink-500 leading-snug">{stat.disclaimer}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Historical Development Milestones Timeline */}
      <section className="py-14 sm:py-20">
        <div className="agk-container">
          <div className="mb-10">
            <span className="agk-eyebrow mb-2">Structural Context</span>
            <h2 className="agk-h2 font-bold text-black">
              Historical Market Development Timeline
            </h2>
            <p className="agk-prose text-sm sm:text-base text-ink-500 mt-2">
              Major civic, transit, aviation, and VDA township milestones shaping Varanasi&apos;s
              urban connectivity. Real estate performance reflects combined market conditions rather
              than any single project in isolation.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {VARANASI_MILESTONES.map((item) => (
              <article
                key={item.id}
                className="rounded-lg border border-line bg-white p-6 flex flex-col justify-between shadow-sm"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold text-black">
                      <CalendarClock className="h-3.5 w-3.5 shrink-0" />
                      {item.dateLabel}
                    </span>
                    <span className="rounded-md bg-cream-100 border border-line px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-ink-700">
                      {item.category}
                    </span>
                  </div>
                  <h3 className="font-sans text-lg font-bold text-black mb-2">{item.title}</h3>
                  <p className="text-sm text-ink-700 leading-relaxed mb-3">{item.summary}</p>
                  <p className="text-xs text-ink-500 leading-relaxed">
                    <strong className="text-black">Market Relevance:</strong> {item.marketRelevance}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-line text-xs">
                  <a
                    href={item.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-semibold text-black hover:underline"
                  >
                    {item.sourceName}
                    <ExternalLink className="h-3 w-3 shrink-0" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Data Transparency Note + CTA */}
      <section className="py-12 sm:py-16 bg-cream-100 border-t border-line">
        <div className="agk-container-narrow">
          <div className="rounded-lg border border-line bg-white p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2 min-w-0">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-black">
                <ShieldCheck className="h-4 w-4 shrink-0" />
                Data Verification Standard
              </div>
              <h3 className="agk-h3 font-bold text-black flex items-center gap-2">
                <FileSpreadsheet className="h-5 w-5 shrink-0 hidden sm:inline" />
                Methodology &amp; Source Attribution
              </h3>
              <p className="agk-prose text-xs sm:text-sm text-ink-700 leading-relaxed">
                Historical built-up land statistics (2000–2020) are sourced from NIUA&apos;s{" "}
                <em>Urban India</em> geospatial study; formal investment &amp; housing unit
                figures reflect Business Standard / PropEquity half-year disclosures (H1 2025 vs
                H1 2026); property rates reflect Housing.com citywide trends; and civic milestones
                cite PIB / VDA / UP RERA records. Varanasi is excluded from the 18-city RBI HPI
                and 50-city NHB RESIDEX, so missing historical years explicitly display{" "}
                <strong>Data unavailable</strong> rather than estimated figures.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Button asChild variant="navy">
                <SmoothLink href="/contact">
                  Consult AGK Varanasi
                  <ArrowRight className="h-4 w-4" />
                </SmoothLink>
              </Button>
              <Button asChild variant="outlineDark">
                <SmoothLink href="/projects">Explore Projects</SmoothLink>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
