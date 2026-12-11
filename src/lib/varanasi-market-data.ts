export type ChartMetricKey = "land" | "investment" | "price" | "units";

export interface HalfYearMarketPeriod {
  id: "h1-2025" | "h1-2026";
  year: 2025 | 2026;
  periodLabel: string;
  dateRange: string;
  investmentCrore: number;
  projectsCount: number;
  housingUnits: number;
  sourceName: string;
  sourceUrl: string;
  publishedDate: string;
  notes: string;
}

export interface AnnualTimelinePoint {
  year: number;
  value: number | null;
  periodTag: string;
  note: string;
  sourceName?: string;
  sourceUrl?: string;
}

export interface YearOptionData {
  year: number;
  label: string;
  hasH1Data: boolean;
  h1Record?: HalfYearMarketPeriod;
  contextNote: string;
}

export interface MarketStatisticCard {
  id: string;
  label: string;
  categoryTag: string;
  value: string;
  comparisonNote: string;
  measurementPeriod: string;
  sourceName: string;
  sourceUrl: string;
  lastUpdated: string;
  disclaimer: string;
}

export interface VaranasiMilestone {
  id: string;
  dateLabel: string;
  year: number;
  title: string;
  category: string;
  summary: string;
  marketRelevance: string;
  sourceName: string;
  sourceUrl: string;
}

export const NIUA_URBAN_INDIA_SOURCE = {
  name: "NIUA / Urban India (Vol. 42, Issue 1, 2022)",
  published: "January–June 2022",
  url: "https://niua.in/sites/default/files/2025-07/2022_1_%20An%20Assessment%20of.pdf",
};

export const BUSINESS_STANDARD_SOURCE = {
  name: "Business Standard (PropEquity report)",
  published: "August 2026",
  url: "https://www.business-standard.com/amp/india-news/religious-tourism-driving-housing-commercial-realty-boom-in-uttar-pradesh-126082800994_1.html",
};

export const HOUSING_COM_SOURCE = {
  name: "Housing.com Varanasi Price Trends",
  url: "https://housing.com/price-trends/property-rates-for-buy-in-varanasi_uttar_pradesh-P2d79g6w23s49280",
};

export const BUILT_UP_LAND_RECORDS: Record<number, { hectares: number; sharePct: string }> = {
  2000: { hectares: 4044.69, sharePct: "11.24% of study area" },
  2010: { hectares: 6521.67, sharePct: "18.12% of study area" },
  2020: { hectares: 9571.59, sharePct: "26.60% of study area" },
};

export const VARANASI_H1_DATA: Record<"2025" | "2026", HalfYearMarketPeriod> = {
  "2025": {
    id: "h1-2025",
    year: 2025,
    periodLabel: "H1 2025",
    dateRange: "Jan–Jun 2025 (Half-Year)",
    investmentCrore: 205.09,
    projectsCount: 4,
    housingUnits: 355,
    sourceName: BUSINESS_STANDARD_SOURCE.name,
    sourceUrl: BUSINESS_STANDARD_SOURCE.url,
    publishedDate: BUSINESS_STANDARD_SOURCE.published,
    notes: "Cumulative first-half 2025 formal real estate launch metrics; not full-year data.",
  },
  "2026": {
    id: "h1-2026",
    year: 2026,
    periodLabel: "H1 2026",
    dateRange: "Jan–Jun 2026 (Half-Year)",
    investmentCrore: 943.99,
    projectsCount: 6,
    housingUnits: 708,
    sourceName: BUSINESS_STANDARD_SOURCE.name,
    sourceUrl: BUSINESS_STANDARD_SOURCE.url,
    publishedDate: BUSINESS_STANDARD_SOURCE.published,
    notes: "Cumulative first-half 2026 formal real estate launch metrics; not full-year data.",
  },
};

export const PROPERTY_PRICE_RECORDS: Record<
  number,
  { ratePerSqFt: number; periodTag: string; note: string }
> = {
  2025: {
    ratePerSqFt: 5800,
    periodTag: "Late 2025 Index",
    note: "Approximate late-2025 Housing.com baseline property rate index (~₹5,800/sq. ft.).",
  },
  2026: {
    ratePerSqFt: 7637,
    periodTag: "2026 City Average",
    note: "Housing.com 2026 citywide average rate (~₹7,637/sq. ft.; ~5.5%–7.5% YoY appreciation).",
  },
};

export const H1_COMPARISON_METRICS = {
  investmentGrowthPct: Math.round(
    ((VARANASI_H1_DATA["2026"].investmentCrore - VARANASI_H1_DATA["2025"].investmentCrore) /
      VARANASI_H1_DATA["2025"].investmentCrore) *
      100
  ), // 360%
  projectCountGrowthPct: Math.round(
    ((VARANASI_H1_DATA["2026"].projectsCount - VARANASI_H1_DATA["2025"].projectsCount) /
      VARANASI_H1_DATA["2025"].projectsCount) *
      100
  ), // 50%
  housingUnitGrowthPct: Math.round(
    ((VARANASI_H1_DATA["2026"].housingUnits - VARANASI_H1_DATA["2025"].housingUnits) /
      VARANASI_H1_DATA["2025"].housingUnits) *
      100
  ), // 99%
  landGrowth2000To2020Pct: Math.round(
    ((BUILT_UP_LAND_RECORDS[2020]!.hectares - BUILT_UP_LAND_RECORDS[2000]!.hectares) /
      BUILT_UP_LAND_RECORDS[2000]!.hectares) *
      100
  ), // 137%
};

export const ALL_TIMELINE_YEARS: number[] = Array.from(
  { length: 27 },
  (_, idx) => 2000 + idx
);

export function getMetricSeries2000To2026(metric: ChartMetricKey): AnnualTimelinePoint[] {
  return ALL_TIMELINE_YEARS.map((year) => {
    if (metric === "land") {
      const rec = BUILT_UP_LAND_RECORDS[year];
      if (rec) {
        return {
          year,
          value: rec.hectares,
          periodTag: `Census / Geospatial Year ${year}`,
          note: `Built-up land footprint: ${rec.hectares.toLocaleString("en-IN")} hectares (${rec.sharePct}). Spatial expansion only — not property prices or demand.`,
          sourceName: NIUA_URBAN_INDIA_SOURCE.name,
          sourceUrl: NIUA_URBAN_INDIA_SOURCE.url,
        };
      }
      return {
        year,
        value: null,
        periodTag: `${year}`,
        note: "Data unavailable (NIUA Urban India geospatial series publishes decadal 2000, 2010, and 2020 intervals).",
      };
    }

    if (metric === "investment") {
      if (year === 2025 || year === 2026) {
        const rec = VARANASI_H1_DATA[String(year) as "2025" | "2026"];
        return {
          year,
          value: rec.investmentCrore,
          periodTag: `${rec.periodLabel} (Jan–Jun)`,
          note: `${rec.periodLabel}: ₹${rec.investmentCrore.toFixed(2)} Cr across ${rec.projectsCount} new projects (half-year total, not full-year).`,
          sourceName: BUSINESS_STANDARD_SOURCE.name,
          sourceUrl: BUSINESS_STANDARD_SOURCE.url,
        };
      }
      return {
        year,
        value: null,
        periodTag: `${year}`,
        note: "Data unavailable (Business Standard / PropEquity disclosure covers H1 2025 & H1 2026 only).",
      };
    }

    if (metric === "units") {
      if (year === 2025 || year === 2026) {
        const rec = VARANASI_H1_DATA[String(year) as "2025" | "2026"];
        return {
          year,
          value: rec.housingUnits,
          periodTag: `${rec.periodLabel} (Jan–Jun)`,
          note: `${rec.periodLabel}: ${rec.housingUnits.toLocaleString("en-IN")} formal housing units launched across ${rec.projectsCount} projects.`,
          sourceName: BUSINESS_STANDARD_SOURCE.name,
          sourceUrl: BUSINESS_STANDARD_SOURCE.url,
        };
      }
      return {
        year,
        value: null,
        periodTag: `${year}`,
        note: "Data unavailable (Verified half-year residential launch unit tally covers H1 2025 & H1 2026 only).",
      };
    }

    // metric === "price"
    const priceRec = PROPERTY_PRICE_RECORDS[year];
    if (priceRec) {
      return {
        year,
        value: priceRec.ratePerSqFt,
        periodTag: priceRec.periodTag,
        note: priceRec.note,
        sourceName: HOUSING_COM_SOURCE.name,
        sourceUrl: HOUSING_COM_SOURCE.url,
      };
    }
    return {
      year,
      value: null,
      periodTag: `${year}`,
      note: "Data unavailable (Varanasi is excluded from RBI's 18-city HPI and NHB RESIDEX's 50-city series; annual citywide historical price series before 2025 is unavailable).",
    };
  });
}

export const MONTHS_LIST = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
] as const;

export const YEAR_OPTIONS: YearOptionData[] = [
  {
    year: 2026,
    label: "2026 (H1)",
    hasH1Data: true,
    h1Record: VARANASI_H1_DATA["2026"],
    contextNote:
      "H1 2026 formal launches reached ~₹943.99 crore across 6 projects and 708 housing units.",
  },
  {
    year: 2025,
    label: "2025 (H1)",
    hasH1Data: true,
    h1Record: VARANASI_H1_DATA["2025"],
    contextNote:
      "H1 2025 recorded ~₹205.09 crore in formal real estate investment across 4 projects and 355 housing units.",
  },
  {
    year: 2020,
    label: "2020 (Land)",
    hasH1Data: false,
    contextNote:
      "NIUA geospatial assessment recorded 9,571.59 hectares of built-up land (26.60% of the study area). H1 investment series unavailable.",
  },
  {
    year: 2010,
    label: "2010 (Land)",
    hasH1Data: false,
    contextNote:
      "NIUA geospatial assessment recorded 6,521.67 hectares of built-up land (18.12% of the study area). H1 investment series unavailable.",
  },
  {
    year: 2000,
    label: "2000 (Land)",
    hasH1Data: false,
    contextNote:
      "NIUA geospatial baseline recorded 4,044.69 hectares of built-up land (11.24% of the study area). H1 investment series unavailable.",
  },
];

export const VARANASI_MARKET_STATISTICS: MarketStatisticCard[] = [
  {
    id: "land-growth",
    label: "Built-up Land Expansion",
    categoryTag: "Spatial Growth (2000–2020)",
    value: "9,571.59 Ha",
    comparisonNote: "Up ~137% from 4,044.69 Ha (2000) & 6,521.67 Ha (2010)",
    measurementPeriod: "2000 → 2010 → 2020 (Decadal Intervals)",
    sourceName: NIUA_URBAN_INDIA_SOURCE.name,
    sourceUrl: NIUA_URBAN_INDIA_SOURCE.url,
    lastUpdated: "Urban India Vol. 42 (2022)",
    disclaimer: "Measures physical built-up land footprint via Landsat imagery — not property prices or sales demand.",
  },
  {
    id: "investment",
    label: "Total Real Estate Investment",
    categoryTag: "Developer Capital (H1)",
    value: "₹943.99 Cr",
    comparisonNote: "Up ~360% vs ₹205.09 Cr in H1 2025",
    measurementPeriod: "H1 2026 (Jan–Jun 2026, Half-Year)",
    sourceName: BUSINESS_STANDARD_SOURCE.name,
    sourceUrl: BUSINESS_STANDARD_SOURCE.url,
    lastUpdated: "August 2026",
    disclaimer: "Measures cumulative H1 new project investment commitments — distinct from price appreciation.",
  },
  {
    id: "projects",
    label: "Number of New Projects",
    categoryTag: "Organized Supply (H1)",
    value: "6 Projects",
    comparisonNote: "Up 50% vs 4 new projects in H1 2025",
    measurementPeriod: "H1 2026 (Jan–Jun 2026, Half-Year)",
    sourceName: BUSINESS_STANDARD_SOURCE.name,
    sourceUrl: BUSINESS_STANDARD_SOURCE.url,
    lastUpdated: "August 2026",
    disclaimer: "Reflects formal organized project launches tracked in the H1 UP regional tally.",
  },
  {
    id: "units",
    label: "New Housing Units",
    categoryTag: "Housing Development (H1)",
    value: "708 Units",
    comparisonNote: "Up ~99% vs 355 housing units in H1 2025",
    measurementPeriod: "H1 2026 (Jan–Jun 2026, Half-Year)",
    sourceName: BUSINESS_STANDARD_SOURCE.name,
    sourceUrl: BUSINESS_STANDARD_SOURCE.url,
    lastUpdated: "August 2026",
    disclaimer: "Represents new H1 housing supply volume, separate from resale demand.",
  },
  {
    id: "avg-price",
    label: "Average Property Price / Sq. Ft.",
    categoryTag: "Property Price Rate",
    value: "₹7,637 / sq. ft.",
    comparisonNote: "Established apartment corridors ~₹6,000–₹6,600 / sq. ft.",
    measurementPeriod: "2026 City Index (5.5%–7.5% YoY appreciation)",
    sourceName: HOUSING_COM_SOURCE.name,
    sourceUrl: HOUSING_COM_SOURCE.url,
    lastUpdated: "2026 Index",
    disclaimer: "RBI HPI (18 cities) & NHB RESIDEX (50 cities) exclude Varanasi; figures reflect Housing.com citywide trends.",
  },
];

export const VARANASI_MILESTONES: VaranasiMilestone[] = [
  {
    id: "urban-land-2010",
    dateLabel: "2000 – 2020 (Decadal)",
    year: 2010,
    title: "Peri-Urban Built-up Footprint Doubling",
    category: "Spatial Expansion (NIUA)",
    summary:
      "Geospatial Landsat mapping in NIUA's Urban India journal measured Varanasi built-up area rising from 4,044.69 ha (2000) to 6,521.67 ha (2010) and 9,571.59 ha (2020).",
    marketRelevance:
      "Expansion concentrated heavily along south-west and north-west edge corridors via agricultural and vacant land absorption.",
    sourceName: NIUA_URBAN_INDIA_SOURCE.name,
    sourceUrl: NIUA_URBAN_INDIA_SOURCE.url,
  },
  {
    id: "ring-road",
    dateLabel: "Late 2018 (Phase I)",
    year: 2018,
    title: "Varanasi Ring Road Connectivity Corridor",
    category: "Road & Highway Bypass",
    summary:
      "Phase I opened around late 2018 (~₹759 crore), routing NH-56, NH-29, and NH-233 traffic around the congested urban core.",
    marketRelevance:
      "Improved arterial access between peripheral residential corridors, Sarnath, and airport approach highways without single-handedly dictating property appreciation.",
    sourceName: "Press Information Bureau (PIB), Govt. of India",
    sourceUrl: "https://pib.gov.in",
  },
  {
    id: "kashi-dham",
    dateLabel: "December 13, 2021",
    year: 2021,
    title: "Shri Kashi Vishwanath Dham Redevelopment",
    category: "Urban & Heritage Infrastructure",
    summary:
      "First phase inaugurated following the March 8, 2019 foundation stone, directly linking the temple precinct to the Ganga riverfront.",
    marketRelevance:
      "Expanded organized pilgrim capacity and stimulated hospitality, commercial retail, and formal lodging demand across central Varanasi.",
    sourceName: "PMIndia / PIB Official Release",
    sourceUrl: "https://pib.gov.in",
  },
  {
    id: "ropeway",
    dateLabel: "March 24, 2023",
    year: 2023,
    title: "Varanasi Urban Public Ropeway (Parvatmala Pariyojana)",
    category: "Urban Mass Transit",
    summary:
      "Foundation stone laid for India's first urban public transport ropeway spanning ~3.75–3.8 km from Cantt Railway Station to Godowlia Chowk via 5 stations.",
    marketRelevance:
      "Engineered to cut core-city transit times from ~45–60 minutes to ~16 minutes, supporting retail and mixed-use accessibility near central stations.",
    sourceName: "Ministry of Road Transport & Highways / PIB",
    sourceUrl: "https://pib.gov.in",
  },
  {
    id: "airport-expansion",
    dateLabel: "June 20, 2024",
    year: 2024,
    title: "Lal Bahadur Shastri International Airport Expansion",
    category: "Aviation & Highway Hub",
    summary:
      "Union Cabinet approved ~₹2,870 crore expansion adding a 75,000 sq. m terminal (capacity 3.9M to 9.9M passengers/year), 4,075 m runway, and 2.89 km highway underpass.",
    marketRelevance:
      "Strengthens long-term air connectivity along the Babatpur–NH-31 corridor alongside parallel state infrastructure investments.",
    sourceName: "Union Cabinet / PIB Release (June 2024)",
    sourceUrl: "https://pib.gov.in",
  },
  {
    id: "vda-township",
    dateLabel: "September 17, 2026",
    year: 2026,
    title: "VDA Anand Kashi Township UP RERA Registration",
    category: "VDA Planned Township",
    summary:
      "Varanasi Development Authority completed UP RERA registration (UPRERAPRJ374430/09/2026) for its planned township at Kallipur along the Prayagraj–Varanasi Road (application dates TBA).",
    marketRelevance:
      "Marks VDA's largest integrated greenfield residential-commercial township initiative in over three decades, signaling formal urban supply expansion.",
    sourceName: "Varanasi Development Authority / UP RERA",
    sourceUrl: "https://www.vdavns.com",
  },
];
