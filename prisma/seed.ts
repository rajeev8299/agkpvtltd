import { PrismaClient, RoleName, ProjectStatus } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding AGK Real Estate database...");

  // 1. Roles
  const adminRole = await prisma.role.upsert({
    where: { name: RoleName.ADMIN },
    update: {},
    create: {
      name: RoleName.ADMIN,
      description: "Full administrative access to projects, enquiries, content, and settings.",
    },
  });

  const customerRole = await prisma.role.upsert({
    where: { name: RoleName.CUSTOMER },
    update: {},
    create: {
      name: RoleName.CUSTOMER,
      description: "Registered client / investor portal user.",
    },
  });

  // 2. Initial Admin User (from env or secure placeholder warning)
  const adminEmail = process.env.SEED_ADMIN_EMAIL || "admin@agk-prestige.com";
  const adminPassword = process.env.SEED_ADMIN_PASSWORD || "ChangeMeImmediately123!";
  const adminHash = await bcrypt.hash(adminPassword, 12);

  await prisma.user.upsert({
    where: { email: adminEmail },
    update: {
      roleId: adminRole.id,
    },
    create: {
      name: "AGK Administrator",
      email: adminEmail,
      passwordHash: adminHash,
      roleId: adminRole.id,
      isActive: true,
    },
  });

  // Ensure customerRole is referenced so lint doesn't flag unused
  void customerRole;

  // 3. Property Categories (from existing projects.html)
  const categoriesData = [
    {
      name: "Residential",
      slug: "residential",
      description: "Luxury residences, penthouse collections, and private villas.",
      sortOrder: 1,
    },
    {
      name: "Commercial Prestige",
      slug: "commercial",
      description: "Institutional-grade commercial towers and landscaped business campuses.",
      sortOrder: 2,
    },
    {
      name: "Mixed-Use",
      slug: "mixed-use",
      description: "Integrated districts combining retail, residential, cultural, and hospitality spaces.",
      sortOrder: 3,
    },
    {
      name: "Private Commission",
      slug: "private-commission",
      description: "Fully bespoke private residences conceived in collaboration with owners.",
      sortOrder: 4,
    },
  ];

  const categories: Record<string, string> = {};
  for (const cat of categoriesData) {
    const record = await prisma.propertyCategory.upsert({
      where: { slug: cat.slug },
      update: { name: cat.name, description: cat.description, sortOrder: cat.sortOrder },
      create: cat,
    });
    categories[cat.slug] = record.id;
  }

  // 4. Locations (from existing contact.html + unassigned global portfolio)
  const locationsData = [
    {
      name: "London — Mayfair",
      slug: "london",
      city: "London",
      country: "United Kingdom",
      address: "1 Prestige Square, Mayfair, London W1J 9BF",
      latitude: 51.5095,
      longitude: -0.1476,
    },
    {
      name: "Tokyo — Chiyoda",
      slug: "tokyo",
      city: "Tokyo",
      country: "Japan",
      address: "Marunouchi Tower, 27F, Chiyoda City, Tokyo",
      latitude: 35.6812,
      longitude: 139.7671,
    },
    {
      name: "Lisbon — Avenida da Liberdade",
      slug: "lisbon",
      city: "Lisbon",
      country: "Portugal",
      address: "Avenida da Liberdade 220, Lisbon",
      latitude: 38.7223,
      longitude: -9.1483,
    },
    {
      name: "Global Portfolio (Location Pending Admin Assignment)",
      slug: "global-pending",
      city: "Pending Admin Completion",
      country: "Global",
      address: "Exact project address pending admin verification",
      latitude: null,
      longitude: null,
    },
  ];

  const locations: Record<string, string> = {};
  for (const loc of locationsData) {
    const record = await prisma.location.upsert({
      where: { slug: loc.slug },
      update: { name: loc.name, city: loc.city, country: loc.country, address: loc.address },
      create: loc,
    });
    locations[loc.slug] = record.id;
  }

  // 5. Existing Verified Projects (from projects.html & portfolio.html)
  // Missing facts (prices, sizes, exact possession dates, approvals) are kept null
  // with needsAdminCompletion: true so no fabricated data is ever displayed.
  const projectsSeed = [
    {
      title: "The Skyline Residences",
      slug: "the-skyline-residences",
      status: ProjectStatus.ONGOING,
      availabilityLabel: "Now Available",
      shortDescription:
        "Penthouse collections redefining urban luxury with panoramic city views and bespoke interior finishes.",
      fullDescription:
        "A curated penthouse collection redefining urban luxury with panoramic city views and bespoke interior finishes. Detailed technical specifications, unit configurations, pricing schedules, and regulatory approvals are managed by our advisory desk and marked for admin completion.",
      heroImageUrl:
        "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80",
      featured: true,
      categorySlug: "residential",
      locationSlug: "global-pending",
      images: [
        {
          url: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80",
          altText: "The Skyline Residences architectural facade",
          caption: "The Skyline Residences — Urban Penthouse Collection",
          category: "exterior",
          isPrimary: true,
          sortOrder: 1,
        },
      ],
    },
    {
      title: "Arco Financial Tower",
      slug: "arco-financial-tower",
      status: ProjectStatus.ONGOING,
      availabilityLabel: "Leasing",
      shortDescription:
        "A landmark commercial address engineered for institutional tenants and global finance.",
      fullDescription:
        "A landmark commercial address engineered for institutional tenants and global finance, featuring bespoke interior finishes across executive lobbies and common spaces.",
      heroImageUrl:
        "https://images.unsplash.com/photo-1460574283810-2aab119d8511?auto=format&fit=crop&w=1200&q=80",
      featured: true,
      categorySlug: "commercial",
      locationSlug: "global-pending",
      images: [
        {
          url: "https://images.unsplash.com/photo-1460574283810-2aab119d8511?auto=format&fit=crop&w=1200&q=80",
          altText: "Arco Financial Tower exterior elevation",
          caption: "Arco Financial Tower — Commercial Prestige",
          category: "exterior",
          isPrimary: true,
          sortOrder: 1,
        },
        {
          url: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1000&q=80",
          altText: "Arco Tower Lobby bespoke interior finishes",
          caption: "Arco Tower Lobby — Bespoke interior finishes",
          category: "interior",
          isPrimary: false,
          sortOrder: 2,
        },
      ],
    },
    {
      title: "Meridian Quarter",
      slug: "meridian-quarter",
      status: ProjectStatus.ONGOING,
      availabilityLabel: "Under Construction",
      shortDescription:
        "An integrated district blending retail, residence and hospitality within one visionary masterplan.",
      fullDescription:
        "An integrated district blending retail, residence and hospitality within one visionary masterplan, anchored by landscaped grounds across the Meridian Gardens precinct.",
      heroImageUrl:
        "https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=1200&q=80",
      featured: true,
      categorySlug: "mixed-use",
      locationSlug: "global-pending",
      images: [
        {
          url: "https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=1200&q=80",
          altText: "Meridian Quarter masterplan architecture",
          caption: "Meridian Quarter — Mixed-Use Masterplan",
          category: "exterior",
          isPrimary: true,
          sortOrder: 1,
        },
        {
          url: "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&w=1000&q=80",
          altText: "Meridian Gardens landscaped grounds",
          caption: "Meridian Gardens — Landscaped grounds within the Meridian Quarter",
          category: "landscape",
          isPrimary: false,
          sortOrder: 2,
        },
      ],
    },
    {
      title: "Solstice Villas",
      slug: "solstice-villas",
      status: ProjectStatus.COMPLETED,
      availabilityLabel: "Sold Out",
      shortDescription:
        "Private coastal villas designed around light, water and uncompromising material craft.",
      fullDescription:
        "Completed private coastal villa enclave designed around natural light, water, and uncompromising material craftsmanship.",
      heroImageUrl:
        "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80",
      featured: false,
      categorySlug: "residential",
      locationSlug: "global-pending",
      images: [
        {
          url: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80",
          altText: "Solstice Villas coastal architecture",
          caption: "Solstice Villas — Private Coastal Residences",
          category: "exterior",
          isPrimary: true,
          sortOrder: 1,
        },
      ],
    },
    {
      title: "Obsidian Business Park",
      slug: "obsidian-business-park",
      status: ProjectStatus.COMPLETED,
      availabilityLabel: "Now Leasing",
      shortDescription:
        "A campus of low-rise commercial pavilions set within landscaped grounds.",
      fullDescription:
        "A completed campus of low-rise commercial pavilions set within thoughtfully landscaped grounds for institutional and corporate occupiers.",
      heroImageUrl:
        "https://images.unsplash.com/photo-1487958449943-2429e8be8625?auto=format&fit=crop&w=1200&q=80",
      featured: false,
      categorySlug: "commercial",
      locationSlug: "global-pending",
      images: [
        {
          url: "https://images.unsplash.com/photo-1487958449943-2429e8be8625?auto=format&fit=crop&w=1200&q=80",
          altText: "Obsidian Business Park low-rise pavilion",
          caption: "Obsidian Business Park — Low-rise Commercial Campus",
          category: "exterior",
          isPrimary: true,
          sortOrder: 1,
        },
      ],
    },
    {
      title: "The Ashworth Estate",
      slug: "the-ashworth-estate",
      status: ProjectStatus.COMPLETED,
      availabilityLabel: "Bespoke",
      shortDescription:
        "A fully bespoke private residence conceived in close collaboration with its owners.",
      fullDescription:
        "A fully bespoke private commission residence conceived in close collaboration with its owners, featuring custom architectural interiors.",
      heroImageUrl:
        "https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1200&q=80",
      featured: false,
      categorySlug: "private-commission",
      locationSlug: "global-pending",
      images: [
        {
          url: "https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1200&q=80",
          altText: "The Ashworth Estate exterior",
          caption: "The Ashworth Estate — Private Commission",
          category: "exterior",
          isPrimary: true,
          sortOrder: 1,
        },
        {
          url: "https://images.unsplash.com/photo-1523217582562-09d0def993a6?auto=format&fit=crop&w=1000&q=80",
          altText: "Ashworth Estate bespoke interior",
          caption: "Ashworth Estate Interior — Fully bespoke private residence",
          category: "interior",
          isPrimary: false,
          sortOrder: 2,
        },
      ],
    },
    {
      title: "Harborview Exchange",
      slug: "harborview-exchange",
      status: ProjectStatus.UPCOMING,
      availabilityLabel: "Planning",
      shortDescription:
        "Waterfront regeneration combining cultural, retail and residential programming.",
      fullDescription:
        "An upcoming waterfront regeneration masterplan combining cultural, retail, and residential programming alongside the Harborview Promenade.",
      heroImageUrl:
        "https://images.unsplash.com/photo-1493397212122-2b85dda8106b?auto=format&fit=crop&w=1200&q=80",
      featured: false,
      categorySlug: "mixed-use",
      locationSlug: "global-pending",
      images: [
        {
          url: "https://images.unsplash.com/photo-1493397212122-2b85dda8106b?auto=format&fit=crop&w=1200&q=80",
          altText: "Harborview Exchange waterfront masterplan",
          caption: "Harborview Exchange — Waterfront Regeneration",
          category: "exterior",
          isPrimary: true,
          sortOrder: 1,
        },
        {
          url: "https://images.unsplash.com/photo-1523192193543-6e7296d960e4?auto=format&fit=crop&w=1000&q=80",
          altText: "Harborview Promenade landscaping",
          caption: "Harborview Promenade — Waterfront regeneration landscaping",
          category: "landscape",
          isPrimary: false,
          sortOrder: 2,
        },
      ],
    },
    {
      title: "Lumen Towers",
      slug: "lumen-towers",
      status: ProjectStatus.ONGOING,
      availabilityLabel: "Now Available",
      shortDescription:
        "Twin residential towers with sky gardens and panoramic wraparound terraces.",
      fullDescription:
        "Twin residential towers engineered with elevated sky gardens and panoramic wraparound terraces.",
      heroImageUrl:
        "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80",
      featured: true,
      categorySlug: "residential",
      locationSlug: "global-pending",
      images: [
        {
          url: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80",
          altText: "Lumen Towers residential elevation",
          caption: "Lumen Towers — Twin Residential Towers",
          category: "exterior",
          isPrimary: true,
          sortOrder: 1,
        },
      ],
    },
    {
      title: "Ridgeline Retreat",
      slug: "ridgeline-retreat",
      status: ProjectStatus.UPCOMING,
      availabilityLabel: "Bespoke",
      shortDescription:
        "A mountainside residence engineered for privacy, resilience and elevated living.",
      fullDescription:
        "An upcoming private commission mountainside residence engineered for privacy, resilience, and elevated living.",
      heroImageUrl:
        "https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?auto=format&fit=crop&w=1200&q=80",
      featured: false,
      categorySlug: "private-commission",
      locationSlug: "global-pending",
      images: [
        {
          url: "https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?auto=format&fit=crop&w=1200&q=80",
          altText: "Ridgeline Retreat mountainside residence",
          caption: "Ridgeline Retreat — Private Commission",
          category: "exterior",
          isPrimary: true,
          sortOrder: 1,
        },
      ],
    },
  ];

  for (const p of projectsSeed) {
    const existing = await prisma.project.findUnique({ where: { slug: p.slug } });
    if (!existing) {
      await prisma.project.create({
        data: {
          title: p.title,
          slug: p.slug,
          status: p.status,
          availabilityLabel: p.availabilityLabel,
          shortDescription: p.shortDescription,
          fullDescription: p.fullDescription,
          heroImageUrl: p.heroImageUrl,
          featured: p.featured,
          isPublished: true,
          needsAdminCompletion: true,
          priceDisplayNote: "Available Upon Request",
          categoryId: categories[p.categorySlug]!,
          locationId: locations[p.locationSlug]!,
          images: {
            create: p.images,
          },
        },
      });
    }
  }

  // 6. Leadership Team (from existing about.html)
  const teamSeed = [
    {
      name: "Alistair Grey",
      role: "Founder & CEO",
      bio: "Leading AGK's architectural vision and global capital stewardship since 1994.",
      photoUrl:
        "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=500&q=75",
      sortOrder: 1,
    },
    {
      name: "Keiko Nakamura",
      role: "Chief Architect",
      bio: "Directing AGK's in-house architectural studio across residential, commercial, and mixed-use masterplans.",
      photoUrl:
        "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=500&q=75",
      sortOrder: 2,
    },
    {
      name: "Marcus Whitfield",
      role: "Head of Investments",
      bio: "Overseeing off-market acquisitions, underwriting, and institutional asset management across 12 global markets.",
      photoUrl:
        "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=500&q=75",
      sortOrder: 3,
    },
  ];

  for (const member of teamSeed) {
    const exists = await prisma.teamMember.findFirst({ where: { name: member.name } });
    if (!exists) {
      await prisma.teamMember.create({ data: member });
    }
  }

  // 7. Blog Categories (ready for Admin publishing — no fabricated articles seeded)
  const blogCategories = [
    {
      name: "Market Insights",
      slug: "market-insights",
      description: "Institutional real estate commentary and global market analysis.",
    },
    {
      name: "Architectural Design",
      slug: "architectural-design",
      description: "Studio perspectives on residential, commercial, and sustainable masterplanning.",
    },
    {
      name: "Sustainability",
      slug: "sustainability",
      description: "Progress towards AGK's Net Zero by 2035 framework.",
    },
  ];

  for (const bc of blogCategories) {
    await prisma.blogCategory.upsert({
      where: { slug: bc.slug },
      update: { name: bc.name, description: bc.description },
      create: bc,
    });
  }

  // 8. Verified Site Settings (from existing HTML pages)
  const settingsSeed = [
    { key: "company_name", value: "AGK", group: "general", label: "Company Display Name" },
    {
      key: "company_tagline",
      value: "Architectural Prestige & Investment Security",
      group: "general",
      label: "Company Tagline",
    },
    {
      key: "company_founded",
      value: "1994",
      group: "general",
      label: "Year Founded",
    },
    {
      key: "contact_email",
      value: "inquiries@agk-prestige.com",
      group: "contact",
      label: "Primary Contact Email",
    },
    {
      key: "contact_phone",
      value: "+44 20 7946 0958",
      group: "contact",
      label: "Primary Contact Phone",
    },
    {
      key: "whatsapp_number",
      value: "",
      group: "contact",
      label: "WhatsApp Number (digits only with country code — pending admin confirmation)",
    },
    {
      key: "stat_years_experience",
      value: "30+",
      group: "stats",
      label: "Years of Excellence",
    },
    {
      key: "stat_completed_developments",
      value: "120+",
      group: "stats",
      label: "Completed Developments",
    },
    {
      key: "stat_global_markets",
      value: "12",
      group: "stats",
      label: "Global Markets",
    },
    {
      key: "stat_aum",
      value: "$4.8B",
      group: "stats",
      label: "Assets Under Management",
    },
    {
      key: "seo_default_title",
      value: "AGK | Architectural Prestige & Investment Security",
      group: "seo",
      label: "Default SEO Title",
    },
    {
      key: "seo_default_description",
      value:
        "AGK — Visionary living spaces and bespoke investment security. Three decades of architectural prestige across residential, commercial, and mixed-use developments.",
      group: "seo",
      label: "Default SEO Description",
    },
  ];

  for (const s of settingsSeed) {
    await prisma.siteSetting.upsert({
      where: { key: s.key },
      update: { label: s.label, group: s.group },
      create: s,
    });
  }

  console.log("Seed complete.");
}

main()
  .catch((error) => {
    console.error("Seed error:", error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
