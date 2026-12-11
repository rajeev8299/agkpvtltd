import { z } from "zod";

export const enquirySchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Full name must be at least 2 characters.")
    .max(120, "Full name is too long."),
  email: z.string().trim().email("Please enter a valid email address.").max(180),
  phone: z
    .string()
    .trim()
    .max(40, "Phone number is too long.")
    .optional()
    .or(z.literal("")),
  subject: z.string().trim().max(160).optional().or(z.literal("")),
  enquiryType: z
    .enum(["GENERAL", "PROJECT", "INVESTMENT", "PRIVATE_COMMISSION"])
    .default("GENERAL"),
  investmentHorizon: z.string().trim().max(80).optional().or(z.literal("")),
  investmentSize: z.string().trim().max(80).optional().or(z.literal("")),
  projectId: z.string().trim().optional().or(z.literal("")),
  sourcePage: z.string().trim().max(200).optional().or(z.literal("")),
  message: z
    .string()
    .trim()
    .min(5, "Please provide a brief message (at least 5 characters).")
    .max(3000, "Message must be under 3000 characters."),
  // Honeypot spam field — must remain empty
  website: z.string().max(0, "Spam detected.").optional().or(z.literal("")),
});

export const enquiryUpdateSchema = z.object({
  status: z.enum(["NEW", "CONTACTED", "QUALIFIED", "CLOSED", "SPAM"]),
  adminNotes: z.string().max(2000).optional().nullable(),
});

export const registerSchema = z.object({
  name: z.string().trim().min(2, "Name is required.").max(100),
  email: z.string().trim().email("Valid email is required.").max(180),
  phone: z.string().trim().max(40).optional().or(z.literal("")),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters.")
    .max(100, "Password is too long."),
});

export const projectSchema = z.object({
  title: z.string().trim().min(2, "Project title is required.").max(160),
  slug: z.string().trim().min(2, "Slug is required.").max(180),
  status: z.enum(["ONGOING", "UPCOMING", "COMPLETED"]),
  availabilityLabel: z.string().trim().max(80).optional().nullable(),
  shortDescription: z.string().trim().min(10).max(500),
  fullDescription: z.string().trim().max(10000).optional().nullable(),
  heroImageUrl: z.string().trim().min(1, "Hero image URL is required.").max(1000),
  featured: z.boolean().default(false),
  isPublished: z.boolean().default(true),
  needsAdminCompletion: z.boolean().default(false),
  startingPrice: z.coerce.number().nonnegative().optional().nullable(),
  currency: z.string().trim().min(3).max(6).default("USD"),
  priceDisplayNote: z.string().trim().max(120).optional().nullable(),
  minSizeSqFt: z.coerce.number().int().positive().optional().nullable(),
  maxSizeSqFt: z.coerce.number().int().positive().optional().nullable(),
  possessionDate: z.string().trim().max(120).optional().nullable(),
  approvalStatus: z.string().trim().max(240).optional().nullable(),
  brochureUrl: z.string().trim().max(1000).optional().nullable(),
  floorPlanUrl: z.string().trim().max(1000).optional().nullable(),
  mapEmbedUrl: z.string().trim().max(1500).optional().nullable(),
  latitude: z.coerce.number().min(-90).max(90).optional().nullable(),
  longitude: z.coerce.number().min(-180).max(180).optional().nullable(),
  seoTitle: z.string().trim().max(180).optional().nullable(),
  seoDescription: z.string().trim().max(320).optional().nullable(),
  categoryId: z.string().trim().min(1, "Category is required."),
  locationId: z.string().trim().min(1, "Location is required."),
  amenities: z.array(z.string().trim().min(1).max(120)).optional(),
  specifications: z
    .array(
      z.object({
        label: z.string().trim().min(1).max(100),
        value: z.string().trim().min(1).max(200),
      })
    )
    .optional()
    .nullable(),
  nearbyFacilities: z
    .array(
      z.object({
        name: z.string().trim().min(1).max(140),
        distance: z.string().trim().max(60).optional(),
        type: z.string().trim().max(60).optional(),
      })
    )
    .optional()
    .nullable(),
  galleryImages: z
    .array(
      z.object({
        url: z.string().trim().min(1).max(1000),
        altText: z.string().trim().min(1).max(200),
        caption: z.string().trim().max(200).optional().nullable(),
        category: z.string().trim().max(40).default("exterior"),
      })
    )
    .optional(),
  configurations: z
    .array(
      z.object({
        name: z.string().trim().min(1).max(120),
        areaSqFt: z.coerce.number().int().positive().optional().nullable(),
        bedrooms: z.coerce.number().int().nonnegative().optional().nullable(),
        bathrooms: z.coerce.number().int().nonnegative().optional().nullable(),
        price: z.coerce.number().nonnegative().optional().nullable(),
        availability: z.string().trim().max(80).optional().nullable(),
      })
    )
    .optional(),
});

export const categorySchema = z.object({
  name: z.string().trim().min(2).max(100),
  slug: z.string().trim().min(2).max(100),
  description: z.string().trim().max(400).optional().nullable(),
  sortOrder: z.coerce.number().int().default(0),
});

export const testimonialSchema = z.object({
  clientName: z.string().trim().min(2).max(120),
  clientRole: z.string().trim().max(120).optional().nullable(),
  companyOrLocation: z.string().trim().max(140).optional().nullable(),
  quote: z.string().trim().min(10).max(1500),
  rating: z.coerce.number().int().min(1).max(5).default(5),
  projectName: z.string().trim().max(140).optional().nullable(),
  isPublished: z.boolean().default(true),
  sortOrder: z.coerce.number().int().default(0),
});

export const blogSchema = z.object({
  title: z.string().trim().min(4).max(200),
  slug: z.string().trim().min(2).max(220),
  excerpt: z.string().trim().min(10).max(500),
  content: z.string().trim().min(20).max(30000),
  coverImageUrl: z.string().trim().max(1000).optional().nullable(),
  isPublished: z.boolean().default(false),
  seoTitle: z.string().trim().max(180).optional().nullable(),
  seoDescription: z.string().trim().max(320).optional().nullable(),
  categoryId: z.string().trim().min(1, "Blog category is required."),
});

export const siteSettingUpdateSchema = z.object({
  settings: z.array(
    z.object({
      key: z.string().trim().min(1).max(100),
      value: z.string().max(5000),
    })
  ),
});
