import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { requireAdminSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { getCategories, getLocations, getProjects } from "@/lib/data";
import { VERIFIED_SETTINGS } from "@/lib/baseline-data";
import { AdminDashboard } from "@/components/admin/admin-dashboard";

export const metadata: Metadata = {
  title: "Admin Dashboard",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const session = await requireAdminSession();
  if (!session) {
    redirect("/login?callbackUrl=/admin");
  }

  const [projectsRes, categories, locations] = await Promise.all([
    getProjects({ includeUnpublished: true, pageSize: 50 }),
    getCategories(),
    getLocations(),
  ]);

  let enquiries: Array<{
    id: string;
    fullName: string;
    email: string;
    phone: string | null;
    subject: string | null;
    enquiryType: string;
    investmentHorizon: string | null;
    investmentSize: string | null;
    message: string;
    status: string;
    adminNotes: string | null;
    sourcePage: string | null;
    createdAt: string;
    project: { id: string; title: string; slug: string } | null;
  }> = [];

  let testimonials: Array<{
    id: string;
    clientName: string;
    clientRole: string | null;
    companyOrLocation: string | null;
    quote: string;
    rating: number;
    projectName: string | null;
    isPublished: boolean;
  }> = [];

  let blogs: Array<{
    id: string;
    title: string;
    slug: string;
    excerpt: string;
    isPublished: boolean;
    category: { id: string; name: string };
    createdAt: string;
  }> = [];

  let blogCategories: Array<{ id: string; name: string; slug: string }> = [];
  let settingsRows: Array<{ key: string; value: string; label: string | null; group: string }> =
    Object.entries(VERIFIED_SETTINGS).map(([key, value]) => ({
      key,
      value,
      label: key,
      group: "general",
    }));

  if (projectsRes.dbConnected) {
    try {
      const [enqRows, testRows, blogRows, bCatRows, setRows] = await Promise.all([
        prisma.enquiry.findMany({
          include: { project: { select: { id: true, title: true, slug: true } } },
          orderBy: { createdAt: "desc" },
          take: 100,
        }),
        prisma.testimonial.findMany({ orderBy: { sortOrder: "asc" } }),
        prisma.blog.findMany({
          include: { category: { select: { id: true, name: true } } },
          orderBy: { createdAt: "desc" },
        }),
        prisma.blogCategory.findMany({ orderBy: { name: "asc" } }),
        prisma.siteSetting.findMany({ orderBy: { key: "asc" } }),
      ]);

      enquiries = enqRows.map((e) => ({
        ...e,
        createdAt: e.createdAt.toISOString(),
      }));
      testimonials = testRows;
      blogs = blogRows.map((b) => ({
        ...b,
        createdAt: b.createdAt.toISOString(),
      }));
      blogCategories = bCatRows;
      if (setRows.length > 0) {
        settingsRows = setRows;
      }
    } catch (error) {
      console.error("Admin dashboard partial DB load error:", error);
    }
  }

  return (
    <AdminDashboard
      userEmail={session.user.email || ""}
      userName={session.user.name || "Administrator"}
      dbConnected={projectsRes.dbConnected}
      initialProjects={projectsRes.items}
      initialCategories={categories}
      initialLocations={locations}
      initialEnquiries={enquiries}
      initialTestimonials={testimonials}
      initialBlogs={blogs}
      initialBlogCategories={blogCategories}
      initialSettings={settingsRows}
    />
  );
}
