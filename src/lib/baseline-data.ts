import type { ProjectStatus } from "@prisma/client";

export interface PublicProjectDTO {
  id: string;
  title: string;
  slug: string;
  status: ProjectStatus;
  availabilityLabel: string | null;
  shortDescription: string;
  fullDescription: string | null;
  heroImageUrl: string;
  featured: boolean;
  isPublished: boolean;
  needsAdminCompletion: boolean;
  startingPrice: number | null;
  currency: string;
  priceDisplayNote: string | null;
  minSizeSqFt: number | null;
  maxSizeSqFt: number | null;
  possessionDate: string | null;
  approvalStatus: string | null;
  brochureUrl: string | null;
  floorPlanUrl: string | null;
  mapEmbedUrl: string | null;
  latitude: number | null;
  longitude: number | null;
  specifications: Array<{ label: string; value: string }> | null;
  nearbyFacilities: Array<{ name: string; distance?: string; type?: string }> | null;
  seoTitle: string | null;
  seoDescription: string | null;
  category: {
    id: string;
    name: string;
    slug: string;
  };
  location: {
    id: string;
    name: string;
    slug: string;
    city: string;
    country: string;
    address: string | null;
    latitude: number | null;
    longitude: number | null;
  };
  images: Array<{
    id: string;
    url: string;
    altText: string;
    caption: string | null;
    category: string;
    isPrimary: boolean;
    sortOrder: number;
  }>;
  amenities: Array<{
    id: string;
    name: string;
    icon: string | null;
    description: string | null;
  }>;
  configurations: Array<{
    id: string;
    name: string;
    areaSqFt: number | null;
    bedrooms: number | null;
    bathrooms: number | null;
    price: number | null;
    floorPlanUrl: string | null;
    availability: string | null;
  }>;
  createdAt: string;
  updatedAt: string;
}

export const VERIFIED_OFFICES = [
  {
    id: "london",
    name: "London Office",
    city: "London",
    country: "United Kingdom",
    address: "1 Prestige Square, Mayfair, London W1J 9BF",
    latitude: 51.5095,
    longitude: -0.1476,
    phone: "+44 20 7946 0958",
    email: "inquiries@agk-prestige.com",
  },
  {
    id: "tokyo",
    name: "Tokyo Office",
    city: "Tokyo",
    country: "Japan",
    address: "Marunouchi Tower, 27F, Chiyoda City, Tokyo",
    latitude: 35.6812,
    longitude: 139.7671,
    phone: "+44 20 7946 0958",
    email: "inquiries@agk-prestige.com",
  },
  {
    id: "lisbon",
    name: "Portugal Office",
    city: "Lisbon",
    country: "Portugal",
    address: "Avenida da Liberdade 220, Lisbon",
    latitude: 38.7223,
    longitude: -9.1483,
    phone: "+44 20 7946 0958",
    email: "inquiries@agk-prestige.com",
  },
];

export const VERIFIED_TEAM = [
  {
    id: "team-1",
    name: "Alistair Grey",
    role: "Founder & CEO",
    bio: "Leading AGK's architectural vision and global capital stewardship since 1994.",
    photoUrl:
      "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=500&q=75",
  },
  {
    id: "team-2",
    name: "Keiko Nakamura",
    role: "Chief Architect",
    bio: "Directing AGK's in-house architectural studio across residential, commercial, and mixed-use masterplans.",
    photoUrl:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=500&q=75",
  },
  {
    id: "team-3",
    name: "Marcus Whitfield",
    role: "Head of Investments",
    bio: "Overseeing off-market acquisitions, underwriting, and institutional asset management across 12 global markets.",
    photoUrl:
      "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=500&q=75",
  },
];

export const VERIFIED_CATEGORIES = [
  { id: "cat-res", name: "Residential", slug: "residential" },
  { id: "cat-com", name: "Commercial Prestige", slug: "commercial" },
  { id: "cat-mix", name: "Mixed-Use", slug: "mixed-use" },
  { id: "cat-prv", name: "Private Commission", slug: "private-commission" },
];

export const VERIFIED_SETTINGS: Record<string, string> = {
  company_name: "AGK",
  company_tagline: "Architectural Prestige & Investment Security",
  company_founded: "1994",
  contact_email: "inquiries@agk-prestige.com",
  contact_phone: "+44 20 7946 0958",
  whatsapp_number: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "",
  stat_years_experience: "30+",
  stat_completed_developments: "120+",
  stat_global_markets: "12",
  stat_aum: "$4.8B",
  seo_default_title: "AGK | Architectural Prestige & Investment Security",
  seo_default_description:
    "AGK — Visionary living spaces and bespoke investment security. Three decades of architectural prestige across residential, commercial, and mixed-use developments.",
};

const pendingLocation = {
  id: "loc-pending",
  name: "Global Portfolio (Pending Admin Assignment)",
  slug: "global-pending",
  city: "Pending Admin Completion",
  country: "Global",
  address: null,
  latitude: null,
  longitude: null,
};

const nowIso = "2025-01-01T00:00:00.000Z";

export const VERIFIED_PROJECTS_FALLBACK: PublicProjectDTO[] = [
  {
    id: "proj-skyline",
    title: "The Skyline Residences",
    slug: "the-skyline-residences",
    status: "ONGOING",
    availabilityLabel: "Now Available",
    shortDescription:
      "Penthouse collections redefining urban luxury with panoramic city views and bespoke interior finishes.",
    fullDescription:
      "Penthouse collections redefining urban luxury with panoramic city views and bespoke interior finishes.",
    heroImageUrl:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80",
    featured: true,
    isPublished: true,
    needsAdminCompletion: true,
    startingPrice: null,
    currency: "USD",
    priceDisplayNote: "Available Upon Request",
    minSizeSqFt: null,
    maxSizeSqFt: null,
    possessionDate: null,
    approvalStatus: null,
    brochureUrl: null,
    floorPlanUrl: null,
    mapEmbedUrl: null,
    latitude: null,
    longitude: null,
    specifications: null,
    nearbyFacilities: null,
    seoTitle: null,
    seoDescription: null,
    category: { id: "cat-res", name: "Residential", slug: "residential" },
    location: pendingLocation,
    images: [
      {
        id: "img-sky-1",
        url: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80",
        altText: "The Skyline Residences exterior",
        caption: "The Skyline Residences",
        category: "exterior",
        isPrimary: true,
        sortOrder: 1,
      },
    ],
    amenities: [],
    configurations: [],
    createdAt: nowIso,
    updatedAt: nowIso,
  },
  {
    id: "proj-arco",
    title: "Arco Financial Tower",
    slug: "arco-financial-tower",
    status: "ONGOING",
    availabilityLabel: "Leasing",
    shortDescription:
      "A landmark commercial address engineered for institutional tenants and global finance.",
    fullDescription:
      "A landmark commercial address engineered for institutional tenants and global finance.",
    heroImageUrl:
      "https://images.unsplash.com/photo-1460574283810-2aab119d8511?auto=format&fit=crop&w=1200&q=80",
    featured: true,
    isPublished: true,
    needsAdminCompletion: true,
    startingPrice: null,
    currency: "USD",
    priceDisplayNote: "Available Upon Request",
    minSizeSqFt: null,
    maxSizeSqFt: null,
    possessionDate: null,
    approvalStatus: null,
    brochureUrl: null,
    floorPlanUrl: null,
    mapEmbedUrl: null,
    latitude: null,
    longitude: null,
    specifications: null,
    nearbyFacilities: null,
    seoTitle: null,
    seoDescription: null,
    category: { id: "cat-com", name: "Commercial Prestige", slug: "commercial" },
    location: pendingLocation,
    images: [
      {
        id: "img-arco-1",
        url: "https://images.unsplash.com/photo-1460574283810-2aab119d8511?auto=format&fit=crop&w=1200&q=80",
        altText: "Arco Financial Tower exterior",
        caption: "Arco Financial Tower",
        category: "exterior",
        isPrimary: true,
        sortOrder: 1,
      },
      {
        id: "img-arco-2",
        url: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1000&q=80",
        altText: "Arco Tower Lobby bespoke interior finishes",
        caption: "Arco Tower Lobby — Bespoke interior finishes",
        category: "interior",
        isPrimary: false,
        sortOrder: 2,
      },
    ],
    amenities: [],
    configurations: [],
    createdAt: nowIso,
    updatedAt: nowIso,
  },
  {
    id: "proj-meridian",
    title: "Meridian Quarter",
    slug: "meridian-quarter",
    status: "ONGOING",
    availabilityLabel: "Under Construction",
    shortDescription:
      "An integrated district blending retail, residence and hospitality within one visionary masterplan.",
    fullDescription:
      "An integrated district blending retail, residence and hospitality within one visionary masterplan.",
    heroImageUrl:
      "https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=1200&q=80",
    featured: true,
    isPublished: true,
    needsAdminCompletion: true,
    startingPrice: null,
    currency: "USD",
    priceDisplayNote: "Available Upon Request",
    minSizeSqFt: null,
    maxSizeSqFt: null,
    possessionDate: null,
    approvalStatus: null,
    brochureUrl: null,
    floorPlanUrl: null,
    mapEmbedUrl: null,
    latitude: null,
    longitude: null,
    specifications: null,
    nearbyFacilities: null,
    seoTitle: null,
    seoDescription: null,
    category: { id: "cat-mix", name: "Mixed-Use", slug: "mixed-use" },
    location: pendingLocation,
    images: [
      {
        id: "img-mer-1",
        url: "https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=1200&q=80",
        altText: "Meridian Quarter masterplan",
        caption: "Meridian Quarter",
        category: "exterior",
        isPrimary: true,
        sortOrder: 1,
      },
      {
        id: "img-mer-2",
        url: "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&w=1000&q=80",
        altText: "Meridian Gardens landscaped grounds",
        caption: "Meridian Gardens — Landscaped grounds within the Meridian Quarter",
        category: "landscape",
        isPrimary: false,
        sortOrder: 2,
      },
    ],
    amenities: [],
    configurations: [],
    createdAt: nowIso,
    updatedAt: nowIso,
  },
  {
    id: "proj-solstice",
    title: "Solstice Villas",
    slug: "solstice-villas",
    status: "COMPLETED",
    availabilityLabel: "Sold Out",
    shortDescription:
      "Private coastal villas designed around light, water and uncompromising material craft.",
    fullDescription:
      "Private coastal villas designed around light, water and uncompromising material craft.",
    heroImageUrl:
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80",
    featured: false,
    isPublished: true,
    needsAdminCompletion: true,
    startingPrice: null,
    currency: "USD",
    priceDisplayNote: "Sold Out",
    minSizeSqFt: null,
    maxSizeSqFt: null,
    possessionDate: null,
    approvalStatus: null,
    brochureUrl: null,
    floorPlanUrl: null,
    mapEmbedUrl: null,
    latitude: null,
    longitude: null,
    specifications: null,
    nearbyFacilities: null,
    seoTitle: null,
    seoDescription: null,
    category: { id: "cat-res", name: "Residential", slug: "residential" },
    location: pendingLocation,
    images: [
      {
        id: "img-sol-1",
        url: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80",
        altText: "Solstice Villas exterior",
        caption: "Solstice Villas",
        category: "exterior",
        isPrimary: true,
        sortOrder: 1,
      },
    ],
    amenities: [],
    configurations: [],
    createdAt: nowIso,
    updatedAt: nowIso,
  },
  {
    id: "proj-obsidian",
    title: "Obsidian Business Park",
    slug: "obsidian-business-park",
    status: "COMPLETED",
    availabilityLabel: "Now Leasing",
    shortDescription:
      "A campus of low-rise commercial pavilions set within landscaped grounds.",
    fullDescription:
      "A campus of low-rise commercial pavilions set within landscaped grounds.",
    heroImageUrl:
      "https://images.unsplash.com/photo-1487958449943-2429e8be8625?auto=format&fit=crop&w=1200&q=80",
    featured: false,
    isPublished: true,
    needsAdminCompletion: true,
    startingPrice: null,
    currency: "USD",
    priceDisplayNote: "Available Upon Request",
    minSizeSqFt: null,
    maxSizeSqFt: null,
    possessionDate: null,
    approvalStatus: null,
    brochureUrl: null,
    floorPlanUrl: null,
    mapEmbedUrl: null,
    latitude: null,
    longitude: null,
    specifications: null,
    nearbyFacilities: null,
    seoTitle: null,
    seoDescription: null,
    category: { id: "cat-com", name: "Commercial Prestige", slug: "commercial" },
    location: pendingLocation,
    images: [
      {
        id: "img-obs-1",
        url: "https://images.unsplash.com/photo-1487958449943-2429e8be8625?auto=format&fit=crop&w=1200&q=80",
        altText: "Obsidian Business Park exterior",
        caption: "Obsidian Business Park",
        category: "exterior",
        isPrimary: true,
        sortOrder: 1,
      },
    ],
    amenities: [],
    configurations: [],
    createdAt: nowIso,
    updatedAt: nowIso,
  },
  {
    id: "proj-ashworth",
    title: "The Ashworth Estate",
    slug: "the-ashworth-estate",
    status: "COMPLETED",
    availabilityLabel: "Bespoke",
    shortDescription:
      "A fully bespoke private residence conceived in close collaboration with its owners.",
    fullDescription:
      "A fully bespoke private residence conceived in close collaboration with its owners.",
    heroImageUrl:
      "https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1200&q=80",
    featured: false,
    isPublished: true,
    needsAdminCompletion: true,
    startingPrice: null,
    currency: "USD",
    priceDisplayNote: "Bespoke Commission",
    minSizeSqFt: null,
    maxSizeSqFt: null,
    possessionDate: null,
    approvalStatus: null,
    brochureUrl: null,
    floorPlanUrl: null,
    mapEmbedUrl: null,
    latitude: null,
    longitude: null,
    specifications: null,
    nearbyFacilities: null,
    seoTitle: null,
    seoDescription: null,
    category: { id: "cat-prv", name: "Private Commission", slug: "private-commission" },
    location: pendingLocation,
    images: [
      {
        id: "img-ash-1",
        url: "https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1200&q=80",
        altText: "The Ashworth Estate exterior",
        caption: "The Ashworth Estate",
        category: "exterior",
        isPrimary: true,
        sortOrder: 1,
      },
      {
        id: "img-ash-2",
        url: "https://images.unsplash.com/photo-1523217582562-09d0def993a6?auto=format&fit=crop&w=1000&q=80",
        altText: "Ashworth Estate Interior",
        caption: "Ashworth Estate Interior — Fully bespoke private residence",
        category: "interior",
        isPrimary: false,
        sortOrder: 2,
      },
    ],
    amenities: [],
    configurations: [],
    createdAt: nowIso,
    updatedAt: nowIso,
  },
  {
    id: "proj-harborview",
    title: "Harborview Exchange",
    slug: "harborview-exchange",
    status: "UPCOMING",
    availabilityLabel: "Planning",
    shortDescription:
      "Waterfront regeneration combining cultural, retail and residential programming.",
    fullDescription:
      "Waterfront regeneration combining cultural, retail and residential programming.",
    heroImageUrl:
      "https://images.unsplash.com/photo-1493397212122-2b85dda8106b?auto=format&fit=crop&w=1200&q=80",
    featured: false,
    isPublished: true,
    needsAdminCompletion: true,
    startingPrice: null,
    currency: "USD",
    priceDisplayNote: "Available Upon Request",
    minSizeSqFt: null,
    maxSizeSqFt: null,
    possessionDate: null,
    approvalStatus: null,
    brochureUrl: null,
    floorPlanUrl: null,
    mapEmbedUrl: null,
    latitude: null,
    longitude: null,
    specifications: null,
    nearbyFacilities: null,
    seoTitle: null,
    seoDescription: null,
    category: { id: "cat-mix", name: "Mixed-Use", slug: "mixed-use" },
    location: pendingLocation,
    images: [
      {
        id: "img-har-1",
        url: "https://images.unsplash.com/photo-1493397212122-2b85dda8106b?auto=format&fit=crop&w=1200&q=80",
        altText: "Harborview Exchange waterfront view",
        caption: "Harborview Exchange",
        category: "exterior",
        isPrimary: true,
        sortOrder: 1,
      },
      {
        id: "img-har-2",
        url: "https://images.unsplash.com/photo-1523192193543-6e7296d960e4?auto=format&fit=crop&w=1000&q=80",
        altText: "Harborview Promenade landscaping",
        caption: "Harborview Promenade — Waterfront regeneration landscaping",
        category: "landscape",
        isPrimary: false,
        sortOrder: 2,
      },
    ],
    amenities: [],
    configurations: [],
    createdAt: nowIso,
    updatedAt: nowIso,
  },
  {
    id: "proj-lumen",
    title: "Lumen Towers",
    slug: "lumen-towers",
    status: "ONGOING",
    availabilityLabel: "Now Available",
    shortDescription:
      "Twin residential towers with sky gardens and panoramic wraparound terraces.",
    fullDescription:
      "Twin residential towers with sky gardens and panoramic wraparound terraces.",
    heroImageUrl:
      "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80",
    featured: true,
    isPublished: true,
    needsAdminCompletion: true,
    startingPrice: null,
    currency: "USD",
    priceDisplayNote: "Available Upon Request",
    minSizeSqFt: null,
    maxSizeSqFt: null,
    possessionDate: null,
    approvalStatus: null,
    brochureUrl: null,
    floorPlanUrl: null,
    mapEmbedUrl: null,
    latitude: null,
    longitude: null,
    specifications: null,
    nearbyFacilities: null,
    seoTitle: null,
    seoDescription: null,
    category: { id: "cat-res", name: "Residential", slug: "residential" },
    location: pendingLocation,
    images: [
      {
        id: "img-lum-1",
        url: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80",
        altText: "Lumen Towers residential facade",
        caption: "Lumen Towers",
        category: "exterior",
        isPrimary: true,
        sortOrder: 1,
      },
    ],
    amenities: [],
    configurations: [],
    createdAt: nowIso,
    updatedAt: nowIso,
  },
  {
    id: "proj-ridgeline",
    title: "Ridgeline Retreat",
    slug: "ridgeline-retreat",
    status: "UPCOMING",
    availabilityLabel: "Bespoke",
    shortDescription:
      "A mountainside residence engineered for privacy, resilience and elevated living.",
    fullDescription:
      "A mountainside residence engineered for privacy, resilience and elevated living.",
    heroImageUrl:
      "https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?auto=format&fit=crop&w=1200&q=80",
    featured: false,
    isPublished: true,
    needsAdminCompletion: true,
    startingPrice: null,
    currency: "USD",
    priceDisplayNote: "Bespoke Commission",
    minSizeSqFt: null,
    maxSizeSqFt: null,
    possessionDate: null,
    approvalStatus: null,
    brochureUrl: null,
    floorPlanUrl: null,
    mapEmbedUrl: null,
    latitude: null,
    longitude: null,
    specifications: null,
    nearbyFacilities: null,
    seoTitle: null,
    seoDescription: null,
    category: { id: "cat-prv", name: "Private Commission", slug: "private-commission" },
    location: pendingLocation,
    images: [
      {
        id: "img-rid-1",
        url: "https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?auto=format&fit=crop&w=1200&q=80",
        altText: "Ridgeline Retreat mountainside residence",
        caption: "Ridgeline Retreat",
        category: "exterior",
        isPrimary: true,
        sortOrder: 1,
      },
    ],
    amenities: [],
    configurations: [],
    createdAt: nowIso,
    updatedAt: nowIso,
  },
];
