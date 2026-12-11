import { describe, expect, it } from "vitest";
import {
  ALL_TIMELINE_YEARS,
  BUILT_UP_LAND_RECORDS,
  getMetricSeries2000To2026,
  H1_COMPARISON_METRICS,
  VARANASI_H1_DATA,
  VARANASI_MARKET_STATISTICS,
  VARANASI_MILESTONES,
} from "@/lib/varanasi-market-data";

describe("Varanasi market intelligence verified dataset", () => {
  it("covers every year from 2000 to 2026 without fabricated intermediate points", () => {
    expect(ALL_TIMELINE_YEARS[0]).toBe(2000);
    expect(ALL_TIMELINE_YEARS[ALL_TIMELINE_YEARS.length - 1]).toBe(2026);
    expect(ALL_TIMELINE_YEARS).toHaveLength(27);

    expect(BUILT_UP_LAND_RECORDS[2000]?.hectares).toBe(4044.69);
    expect(BUILT_UP_LAND_RECORDS[2010]?.hectares).toBe(6521.67);
    expect(BUILT_UP_LAND_RECORDS[2020]?.hectares).toBe(9571.59);

    const landSeries = getMetricSeries2000To2026("land");
    expect(landSeries).toHaveLength(27);
    expect(landSeries.find((p) => p.year === 2005)?.value).toBeNull();
    expect(landSeries.find((p) => p.year === 2020)?.value).toBe(9571.59);
  });

  it("stores exact verified H1 2025 and H1 2026 Business Standard figures", () => {
    expect(VARANASI_H1_DATA["2025"].investmentCrore).toBe(205.09);
    expect(VARANASI_H1_DATA["2025"].projectsCount).toBe(4);
    expect(VARANASI_H1_DATA["2025"].housingUnits).toBe(355);

    expect(VARANASI_H1_DATA["2026"].investmentCrore).toBe(943.99);
    expect(VARANASI_H1_DATA["2026"].projectsCount).toBe(6);
    expect(VARANASI_H1_DATA["2026"].housingUnits).toBe(708);

    const invSeries = getMetricSeries2000To2026("investment");
    expect(invSeries.find((p) => p.year === 2024)?.value).toBeNull();
    expect(invSeries.find((p) => p.year === 2025)?.value).toBe(205.09);
    expect(invSeries.find((p) => p.year === 2026)?.value).toBe(943.99);
  });

  it("derives exact H1 2025 vs H1 2026 growth percentages", () => {
    expect(H1_COMPARISON_METRICS.investmentGrowthPct).toBe(360);
    expect(H1_COMPARISON_METRICS.projectCountGrowthPct).toBe(50);
    expect(H1_COMPARISON_METRICS.housingUnitGrowthPct).toBe(99);
  });

  it("includes all 5 distinct statistics and cited milestones with sources", () => {
    expect(VARANASI_MARKET_STATISTICS).toHaveLength(5);
    for (const stat of VARANASI_MARKET_STATISTICS) {
      expect(stat.sourceName.length).toBeGreaterThan(0);
      expect(stat.sourceUrl).toMatch(/^https?:\/\//);
      expect(stat.measurementPeriod.length).toBeGreaterThan(0);
    }

    expect(VARANASI_MILESTONES.length).toBeGreaterThanOrEqual(5);
    for (const m of VARANASI_MILESTONES) {
      expect(m.dateLabel.length).toBeGreaterThan(0);
      expect(m.sourceUrl).toMatch(/^https?:\/\//);
    }
  });
});
