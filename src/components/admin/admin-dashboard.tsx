"use client";

import * as React from "react";
import Link from "next/link";
import { signOut } from "next-auth/react";
import {
  AlertTriangle,
  Building2,
  FileText,
  FolderKanban,
  LogOut,
  Mail,
  MessageSquareQuote,
  Plus,
  Settings,
  Trash2,
  Upload,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input, Select, Textarea } from "@/components/ui/input";
import { Badge } from "@/components/ui/card";
import { cn, slugify } from "@/lib/utils";
import type { PublicProjectDTO } from "@/lib/baseline-data";

interface AdminEnquiry {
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
}

interface AdminTestimonial {
  id: string;
  clientName: string;
  clientRole: string | null;
  companyOrLocation: string | null;
  quote: string;
  rating: number;
  projectName: string | null;
  isPublished: boolean;
}

interface AdminBlog {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  isPublished: boolean;
  category: { id: string; name: string };
  createdAt: string;
}

interface AdminDashboardProps {
  userEmail: string;
  userName: string;
  dbConnected: boolean;
  initialProjects: PublicProjectDTO[];
  initialCategories: Array<{ id: string; name: string; slug: string; sortOrder: number }>;
  initialLocations: Array<{ id: string; name: string; slug: string; city: string }>;
  initialEnquiries: AdminEnquiry[];
  initialTestimonials: AdminTestimonial[];
  initialBlogs: AdminBlog[];
  initialBlogCategories: Array<{ id: string; name: string; slug: string }>;
  initialSettings: Array<{ key: string; value: string; label: string | null; group: string }>;
}

type TabKey =
  | "overview"
  | "projects"
  | "enquiries"
  | "categories"
  | "testimonials"
  | "blogs"
  | "settings";

export function AdminDashboard({
  userEmail,
  userName,
  dbConnected,
  initialProjects,
  initialCategories,
  initialLocations,
  initialEnquiries,
  initialTestimonials,
  initialBlogs,
  initialBlogCategories,
  initialSettings,
}: AdminDashboardProps) {
  const [tab, setTab] = React.useState<TabKey>("overview");
  const [projects, setProjects] = React.useState(initialProjects);
  const [categories, setCategories] = React.useState(initialCategories);
  const [enquiries, setEnquiries] = React.useState(initialEnquiries);
  const [testimonials, setTestimonials] = React.useState(initialTestimonials);
  const [blogs, setBlogs] = React.useState(initialBlogs);
  const [settingsList, setSettingsList] = React.useState(initialSettings);

  const [notice, setNotice] = React.useState<{ type: "ok" | "err"; text: string } | null>(null);
  const [editingProjectId, setEditingProjectId] = React.useState<string | null>(null);
  const [showProjectForm, setShowProjectForm] = React.useState(false);

  // Project Form State
  const [pTitle, setPTitle] = React.useState("");
  const [pSlug, setPSlug] = React.useState("");
  const [pStatus, setPStatus] = React.useState<"ONGOING" | "UPCOMING" | "COMPLETED">("ONGOING");
  const [pAvailability, setPAvailability] = React.useState("Now Available");
  const [pShortDesc, setPShortDesc] = React.useState("");
  const [pFullDesc, setPFullDesc] = React.useState("");
  const [pHeroImage, setPHeroImage] = React.useState("");
  const [pCategoryId, setPCategoryId] = React.useState(initialCategories[0]?.id || "");
  const [pLocationId, setPLocationId] = React.useState(initialLocations[0]?.id || "");
  const [pPrice, setPPrice] = React.useState("");
  const [pCurrency, setPCurrency] = React.useState("USD");
  const [pPriceNote, setPPriceNote] = React.useState("Available Upon Request");
  const [pMinSize, setPMinSize] = React.useState("");
  const [pMaxSize, setPMaxSize] = React.useState("");
  const [pPossession, setPPossession] = React.useState("");
  const [pApproval, setPApproval] = React.useState("");
  const [pBrochureUrl, setPBrochureUrl] = React.useState("");
  const [pFloorPlanUrl, setPFloorPlanUrl] = React.useState("");
  const [pAmenities, setPAmenities] = React.useState("");
  const [pSeoTitle, setPSeoTitle] = React.useState("");
  const [pSeoDesc, setPSeoDesc] = React.useState("");
  const [pFeatured, setPFeatured] = React.useState(false);
  const [pPublished, setPPublished] = React.useState(true);
  const [pNeedsCompletion, setPNeedsCompletion] = React.useState(false);
  const [uploading, setUploading] = React.useState(false);

  // Category Form State
  const [catName, setCatName] = React.useState("");
  const [catDesc, setCatDesc] = React.useState("");

  // Testimonial Form State
  const [tName, setTName] = React.useState("");
  const [tRole, setTRole] = React.useState("");
  const [tLocation, setTLocation] = React.useState("");
  const [tQuote, setTQuote] = React.useState("");

  // Blog Form State
  const [bTitle, setBTitle] = React.useState("");
  const [bExcerpt, setBExcerpt] = React.useState("");
  const [bContent, setBContent] = React.useState("");
  const [bCover, setBCover] = React.useState("");
  const [bCategoryId, setBCategoryId] = React.useState(initialBlogCategories[0]?.id || "");
  const [bPublished, setBPublished] = React.useState(true);

  const openNewProject = () => {
    setEditingProjectId(null);
    setPTitle("");
    setPSlug("");
    setPStatus("ONGOING");
    setPAvailability("Now Available");
    setPShortDesc("");
    setPFullDesc("");
    setPHeroImage("");
    setPCategoryId(categories[0]?.id || "");
    setPLocationId(initialLocations[0]?.id || "");
    setPPrice("");
    setPCurrency("USD");
    setPPriceNote("Available Upon Request");
    setPMinSize("");
    setPMaxSize("");
    setPPossession("");
    setPApproval("");
    setPBrochureUrl("");
    setPFloorPlanUrl("");
    setPAmenities("");
    setPSeoTitle("");
    setPSeoDesc("");
    setPFeatured(false);
    setPPublished(true);
    setPNeedsCompletion(false);
    setShowProjectForm(true);
    setTab("projects");
  };

  const openEditProject = (p: PublicProjectDTO) => {
    setEditingProjectId(p.id);
    setPTitle(p.title);
    setPSlug(p.slug);
    setPStatus(p.status);
    setPAvailability(p.availabilityLabel || "");
    setPShortDesc(p.shortDescription);
    setPFullDesc(p.fullDescription || "");
    setPHeroImage(p.heroImageUrl);
    setPCategoryId(p.category.id);
    setPLocationId(p.location.id);
    setPPrice(p.startingPrice !== null ? String(p.startingPrice) : "");
    setPCurrency(p.currency || "USD");
    setPPriceNote(p.priceDisplayNote || "");
    setPMinSize(p.minSizeSqFt !== null ? String(p.minSizeSqFt) : "");
    setPMaxSize(p.maxSizeSqFt !== null ? String(p.maxSizeSqFt) : "");
    setPPossession(p.possessionDate || "");
    setPApproval(p.approvalStatus || "");
    setPBrochureUrl(p.brochureUrl || "");
    setPFloorPlanUrl(p.floorPlanUrl || "");
    setPAmenities(p.amenities.map((a) => a.name).join(", "));
    setPSeoTitle(p.seoTitle || "");
    setPSeoDesc(p.seoDescription || "");
    setPFeatured(p.featured);
    setPPublished(p.isPublished);
    setPNeedsCompletion(p.needsAdminCompletion);
    setShowProjectForm(true);
    setTab("projects");
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    const fd = new FormData();
    fd.append("file", file);
    try {
      const res = await fetch("/api/upload", { method: "POST", body: fd });
      const data = await res.json();
      if (!res.ok) {
        setNotice({ type: "err", text: data.error || "Image upload failed." });
      } else {
        setPHeroImage(data.url);
        setNotice({ type: "ok", text: `Uploaded image to ${data.url}` });
      }
    } catch {
      setNotice({ type: "err", text: "Network error during upload." });
    } finally {
      setUploading(false);
    }
  };

  const handleSaveProject = async (e: React.FormEvent) => {
    e.preventDefault();
    setNotice(null);

    const payload = {
      title: pTitle,
      slug: pSlug || slugify(pTitle),
      status: pStatus,
      availabilityLabel: pAvailability || null,
      shortDescription: pShortDesc,
      fullDescription: pFullDesc || null,
      heroImageUrl: pHeroImage,
      categoryId: pCategoryId,
      locationId: pLocationId,
      startingPrice: pPrice ? Number(pPrice) : null,
      currency: pCurrency,
      priceDisplayNote: pPriceNote || null,
      minSizeSqFt: pMinSize ? Number(pMinSize) : null,
      maxSizeSqFt: pMaxSize ? Number(pMaxSize) : null,
      possessionDate: pPossession || null,
      approvalStatus: pApproval || null,
      brochureUrl: pBrochureUrl || null,
      floorPlanUrl: pFloorPlanUrl || null,
      seoTitle: pSeoTitle || null,
      seoDescription: pSeoDesc || null,
      featured: pFeatured,
      isPublished: pPublished,
      needsAdminCompletion: pNeedsCompletion,
      amenities: pAmenities
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
    };

    const url = editingProjectId ? `/api/projects/${editingProjectId}` : "/api/projects";
    const method = editingProjectId ? "PATCH" : "POST";

    const res = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    const data = await res.json();
    if (!res.ok) {
      setNotice({ type: "err", text: data.error || "Failed to save project." });
      return;
    }

    const saved = data.project as PublicProjectDTO;
    if (editingProjectId) {
      setProjects((prev) => prev.map((item) => (item.id === saved.id ? saved : item)));
      setNotice({ type: "ok", text: `Updated "${saved.title}".` });
    } else {
      setProjects((prev) => [saved, ...prev]);
      setNotice({ type: "ok", text: `Created "${saved.title}".` });
    }
    setShowProjectForm(false);
  };

  const handleDeleteProject = async (id: string, title: string) => {
    if (!window.confirm(`Delete project "${title}"? This action cannot be undone.`)) return;
    const res = await fetch(`/api/projects/${id}`, { method: "DELETE" });
    if (res.ok) {
      setProjects((prev) => prev.filter((p) => p.id !== id));
      setNotice({ type: "ok", text: `Deleted "${title}".` });
    } else {
      setNotice({ type: "err", text: "Unable to delete project." });
    }
  };

  const handleUpdateEnquiry = async (id: string, status: string, adminNotes: string) => {
    const res = await fetch(`/api/enquiries/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status, adminNotes }),
    });
    if (res.ok) {
      setEnquiries((prev) =>
        prev.map((e) => (e.id === id ? { ...e, status, adminNotes } : e))
      );
      setNotice({ type: "ok", text: "Enquiry updated." });
    } else {
      setNotice({ type: "err", text: "Failed to update enquiry." });
    }
  };

  const handleDeleteEnquiry = async (id: string) => {
    if (!window.confirm("Delete this enquiry permanently?")) return;
    const res = await fetch(`/api/enquiries/${id}`, { method: "DELETE" });
    if (res.ok) {
      setEnquiries((prev) => prev.filter((e) => e.id !== id));
      setNotice({ type: "ok", text: "Enquiry deleted." });
    } else {
      setNotice({ type: "err", text: "Failed to delete enquiry." });
    }
  };

  const handleCreateCategory = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/categories", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: catName,
        slug: slugify(catName),
        description: catDesc || null,
        sortOrder: categories.length + 1,
      }),
    });
    const data = await res.json();
    if (!res.ok) {
      setNotice({ type: "err", text: data.error || "Failed to add category." });
      return;
    }
    setCategories((prev) => [...prev, data.category]);
    setCatName("");
    setCatDesc("");
    setNotice({ type: "ok", text: `Added category "${data.category.name}".` });
  };

  const handleDeleteCategory = async (id: string) => {
    const res = await fetch(`/api/categories/${id}`, { method: "DELETE" });
    const data = await res.json();
    if (!res.ok) {
      setNotice({ type: "err", text: data.error || "Unable to delete category." });
      return;
    }
    setCategories((prev) => prev.filter((c) => c.id !== id));
    setNotice({ type: "ok", text: "Category removed." });
  };

  const handleCreateTestimonial = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/testimonials", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        clientName: tName,
        clientRole: tRole || null,
        companyOrLocation: tLocation || null,
        quote: tQuote,
        isPublished: true,
      }),
    });
    const data = await res.json();
    if (!res.ok) {
      setNotice({ type: "err", text: data.error || "Failed to add testimonial." });
      return;
    }
    setTestimonials((prev) => [data.testimonial, ...prev]);
    setTName("");
    setTRole("");
    setTLocation("");
    setTQuote("");
    setNotice({ type: "ok", text: "Testimonial published." });
  };

  const handleDeleteTestimonial = async (id: string) => {
    const res = await fetch(`/api/testimonials/${id}`, { method: "DELETE" });
    if (res.ok) {
      setTestimonials((prev) => prev.filter((t) => t.id !== id));
      setNotice({ type: "ok", text: "Testimonial deleted." });
    }
  };

  const handleToggleTestimonial = async (id: string, nextPublished: boolean) => {
    const res = await fetch(`/api/testimonials/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ isPublished: nextPublished }),
    });
    if (res.ok) {
      setTestimonials((prev) =>
        prev.map((t) => (t.id === id ? { ...t, isPublished: nextPublished } : t))
      );
      setNotice({
        type: "ok",
        text: nextPublished ? "Testimonial published." : "Testimonial hidden.",
      });
    }
  };

  const handleCreateBlog = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/blogs", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: bTitle,
        slug: slugify(bTitle),
        excerpt: bExcerpt,
        content: bContent,
        coverImageUrl: bCover || null,
        categoryId: bCategoryId,
        isPublished: bPublished,
      }),
    });
    const data = await res.json();
    if (!res.ok) {
      setNotice({ type: "err", text: data.error || "Failed to create article." });
      return;
    }
    setBlogs((prev) => [data.blog, ...prev]);
    setBTitle("");
    setBExcerpt("");
    setBContent("");
    setBCover("");
    setNotice({ type: "ok", text: `Saved article "${data.blog.title}".` });
  };

  const handleDeleteBlog = async (id: string) => {
    const res = await fetch(`/api/blogs/${id}`, { method: "DELETE" });
    if (res.ok) {
      setBlogs((prev) => prev.filter((b) => b.id !== id));
      setNotice({ type: "ok", text: "Article deleted." });
    }
  };

  const handleToggleBlog = async (id: string, nextPublished: boolean) => {
    const res = await fetch(`/api/blogs/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ isPublished: nextPublished }),
    });
    if (res.ok) {
      setBlogs((prev) =>
        prev.map((b) => (b.id === id ? { ...b, isPublished: nextPublished } : b))
      );
      setNotice({
        type: "ok",
        text: nextPublished ? "Article published." : "Article moved to draft.",
      });
    }
  };

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/settings", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        settings: settingsList.map((s) => ({ key: s.key, value: s.value })),
      }),
    });
    if (res.ok) {
      setNotice({ type: "ok", text: "Site settings and SEO metadata updated." });
    } else {
      setNotice({ type: "err", text: "Failed to update settings." });
    }
  };

  const stats = {
    totalProjects: projects.length,
    ongoing: projects.filter((p) => p.status === "ONGOING").length,
    upcoming: projects.filter((p) => p.status === "UPCOMING").length,
    completed: projects.filter((p) => p.status === "COMPLETED").length,
    needsCompletion: projects.filter((p) => p.needsAdminCompletion).length,
    newEnquiries: enquiries.filter((e) => e.status === "NEW").length,
    totalEnquiries: enquiries.length,
  };

  const tabs: Array<{ key: TabKey; label: string; icon: React.ComponentType<{ className?: string }> }> = [
    { key: "overview", label: "Overview", icon: FolderKanban },
    { key: "projects", label: "Projects", icon: Building2 },
    { key: "enquiries", label: `Enquiries (${stats.newEnquiries} new)`, icon: Mail },
    { key: "categories", label: "Categories", icon: FolderKanban },
    { key: "testimonials", label: "Testimonials", icon: MessageSquareQuote },
    { key: "blogs", label: "Blog & News", icon: FileText },
    { key: "settings", label: "Content & SEO", icon: Settings },
  ];

  return (
    <div className="min-h-[80vh] bg-cream-100 py-8 sm:py-10">
      <div className="agk-container space-y-6">
        {/* Header Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-lg border border-line bg-white p-4 sm:p-6">
          <div className="min-w-0">
            <span className="agk-eyebrow mb-1">AGK Management Suite</span>
            <h1 className="font-sans text-2xl sm:text-3xl font-bold text-navy-950">
              Admin Dashboard
            </h1>
            <p className="text-xs text-ink-500 mt-1 break-all">
              Signed in as {userName} ({userEmail})
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Button type="button" size="sm" onClick={openNewProject}>
              <Plus className="h-4 w-4" />
              New Project
            </Button>
            <Button
              type="button"
              variant="outlineDark"
              size="sm"
              onClick={() => signOut({ callbackUrl: "/" })}
            >
              <LogOut className="h-4 w-4" />
              Sign Out
            </Button>
          </div>
        </div>

        {!dbConnected && (
          <div className="flex items-start gap-3 rounded-lg border border-black bg-cream-200 p-4 text-xs text-black">
            <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5 text-black" />
            <span>
              PostgreSQL connection is not active yet. Configure <code>DATABASE_URL</code> and run{" "}
              <code>npm run db:migrate</code> + <code>npm run db:seed</code> to persist changes.
            </span>
          </div>
        )}

        {notice && (
          <div
            className={cn(
              "rounded-lg border p-3.5 text-xs font-medium",
              notice.type === "ok"
                ? "border-black bg-white text-black"
                : "border-black bg-cream-200 text-black"
            )}
          >
            {notice.text}
          </div>
        )}

        {/* Tabs */}
        <div className="flex flex-wrap gap-2 border-b border-line pb-3">
          {tabs.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.key}
                type="button"
                onClick={() => setTab(item.key)}
                className={cn(
                  "inline-flex min-h-[40px] items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer",
                  tab === item.key
                    ? "bg-black text-white border border-black"
                    : "bg-white border border-[#d4d4d4] text-black hover:bg-cream-200"
                )}
              >
                <Icon className="h-3.5 w-3.5" />
                {item.label}
              </button>
            );
          })}
        </div>

        {/* OVERVIEW TAB */}
        {tab === "overview" && (
          <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,155px),1fr))] gap-4">
            {[
              { label: "Total Projects", value: stats.totalProjects },
              { label: "Ongoing", value: stats.ongoing },
              { label: "Upcoming", value: stats.upcoming },
              { label: "Completed", value: stats.completed },
              { label: "Pending Details", value: stats.needsCompletion },
              { label: "New Enquiries", value: stats.newEnquiries },
            ].map((kpi) => (
              <div key={kpi.label} className="rounded-lg border border-line bg-white p-5">
                <p className="text-[11px] font-bold uppercase tracking-wider text-ink-500">
                  {kpi.label}
                </p>
                <p className="mt-2 font-serif text-3xl font-bold text-navy-950">{kpi.value}</p>
              </div>
            ))}
          </div>
        )}

        {/* PROJECTS TAB */}
        {tab === "projects" && (
          <div className="space-y-6">
            {showProjectForm && (
              <form
                onSubmit={handleSaveProject}
                className="rounded-lg border border-line bg-white p-6 space-y-4"
              >
                <div className="flex items-center justify-between border-b border-line pb-3">
                  <h2 className="font-serif text-xl font-bold text-navy-950">
                    {editingProjectId ? "Edit Project" : "Create New Project"}
                  </h2>
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => {
                      setShowProjectForm(false);
                      setEditingProjectId(null);
                    }}
                  >
                    Cancel
                  </Button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="mb-1 block text-xs font-semibold">Project Title *</label>
                    <Input
                      required
                      value={pTitle}
                      onChange={(e) => {
                        setPTitle(e.target.value);
                        if (!editingProjectId) setPSlug(slugify(e.target.value));
                      }}
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-semibold">URL Slug *</label>
                    <Input required value={pSlug} onChange={(e) => setPSlug(e.target.value)} />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-semibold">Status *</label>
                    <Select
                      value={pStatus}
                      onChange={(e) =>
                        setPStatus(e.target.value as "ONGOING" | "UPCOMING" | "COMPLETED")
                      }
                    >
                      <option value="ONGOING">Ongoing</option>
                      <option value="UPCOMING">Upcoming</option>
                      <option value="COMPLETED">Completed</option>
                    </Select>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="mb-1 block text-xs font-semibold">Category *</label>
                    <Select
                      value={pCategoryId}
                      onChange={(e) => setPCategoryId(e.target.value)}
                    >
                      {categories.map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.name}
                        </option>
                      ))}
                    </Select>
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-semibold">Location *</label>
                    <Select
                      value={pLocationId}
                      onChange={(e) => setPLocationId(e.target.value)}
                    >
                      {initialLocations.map((l) => (
                        <option key={l.id} value={l.id}>
                          {l.name}
                        </option>
                      ))}
                    </Select>
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-semibold">Availability Badge</label>
                    <Input
                      value={pAvailability}
                      onChange={(e) => setPAvailability(e.target.value)}
                      placeholder="Now Available / Leasing / Sold Out"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <div>
                    <label className="mb-1 block text-xs font-semibold">Starting Price</label>
                    <Input
                      type="number"
                      value={pPrice}
                      onChange={(e) => setPPrice(e.target.value)}
                      placeholder="Leave empty if undisclosed"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-semibold">Currency</label>
                    <Input value={pCurrency} onChange={(e) => setPCurrency(e.target.value)} />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-semibold">Min Size (sq ft)</label>
                    <Input
                      type="number"
                      value={pMinSize}
                      onChange={(e) => setPMinSize(e.target.value)}
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-semibold">Max Size (sq ft)</label>
                    <Input
                      type="number"
                      value={pMaxSize}
                      onChange={(e) => setPMaxSize(e.target.value)}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="mb-1 block text-xs font-semibold">Hero Image URL *</label>
                    <div className="flex gap-2">
                      <Input
                        required
                        value={pHeroImage}
                        onChange={(e) => setPHeroImage(e.target.value)}
                        placeholder="/uploads/... or https://..."
                      />
                      <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-line bg-cream-100 px-3 text-xs font-semibold hover:bg-cream-200 shrink-0">
                        <Upload className="h-3.5 w-3.5" />
                        {uploading ? "..." : "Upload"}
                        <input
                          type="file"
                          accept="image/jpeg,image/png,image/webp"
                          onChange={handleImageUpload}
                          className="hidden"
                        />
                      </label>
                    </div>
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-semibold">
                      Price Display Note
                    </label>
                    <Input
                      value={pPriceNote}
                      onChange={(e) => setPPriceNote(e.target.value)}
                      placeholder="Available Upon Request"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="mb-1 block text-xs font-semibold">Possession Date</label>
                    <Input
                      value={pPossession}
                      onChange={(e) => setPPossession(e.target.value)}
                      placeholder="Q4 2027 (only when verified)"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-semibold">
                      Regulatory / Approval Status
                    </label>
                    <Input
                      value={pApproval}
                      onChange={(e) => setPApproval(e.target.value)}
                      placeholder="Verified approval number or status"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="mb-1 block text-xs font-semibold">Brochure URL</label>
                    <Input
                      value={pBrochureUrl}
                      onChange={(e) => setPBrochureUrl(e.target.value)}
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-semibold">Floor Plan URL</label>
                    <Input
                      value={pFloorPlanUrl}
                      onChange={(e) => setPFloorPlanUrl(e.target.value)}
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-1 block text-xs font-semibold">
                    Amenities (comma-separated)
                  </label>
                  <Input
                    value={pAmenities}
                    onChange={(e) => setPAmenities(e.target.value)}
                    placeholder="Private Concierge, Sky Gardens, EV Charging"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs font-semibold">Short Description *</label>
                  <Textarea
                    required
                    value={pShortDesc}
                    onChange={(e) => setPShortDesc(e.target.value)}
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs font-semibold">Full Description</label>
                  <Textarea value={pFullDesc} onChange={(e) => setPFullDesc(e.target.value)} />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="mb-1 block text-xs font-semibold">SEO Meta Title</label>
                    <Input value={pSeoTitle} onChange={(e) => setPSeoTitle(e.target.value)} />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-semibold">
                      SEO Meta Description
                    </label>
                    <Input value={pSeoDesc} onChange={(e) => setPSeoDesc(e.target.value)} />
                  </div>
                </div>

                <div className="flex flex-wrap gap-6 text-xs font-medium">
                  <label className="inline-flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={pFeatured}
                      onChange={(e) => setPFeatured(e.target.checked)}
                    />
                    Featured on Homepage
                  </label>
                  <label className="inline-flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={pPublished}
                      onChange={(e) => setPPublished(e.target.checked)}
                    />
                    Published
                  </label>
                  <label className="inline-flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={pNeedsCompletion}
                      onChange={(e) => setPNeedsCompletion(e.target.checked)}
                    />
                    Mark as Pending Admin Completion
                  </label>
                </div>

                <Button type="submit" variant="navy">
                  {editingProjectId ? "Save Changes" : "Create Project"}
                </Button>
              </form>
            )}

            <div className="w-full overflow-x-auto rounded-lg border border-line bg-white">
              <table className="w-full min-w-[640px] text-left text-sm">
                <thead className="bg-cream-100 text-xs uppercase tracking-wider text-ink-500 border-b border-line">
                  <tr>
                    <th className="px-4 py-3">Project</th>
                    <th className="px-4 py-3">Category</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-4 py-3">Data Completeness</th>
                    <th className="px-4 py-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {projects.map((p) => (
                    <tr key={p.id}>
                      <td className="px-4 py-3 font-semibold text-navy-950">
                        <Link href={`/projects/${p.slug}`} className="hover:underline">
                          {p.title}
                        </Link>
                      </td>
                      <td className="px-4 py-3 text-ink-700">{p.category.name}</td>
                      <td className="px-4 py-3">
                        <Badge variant="navy">{p.status}</Badge>
                      </td>
                      <td className="px-4 py-3">
                        {p.needsAdminCompletion ? (
                          <Badge variant="amber">Needs Completion</Badge>
                        ) : (
                          <Badge variant="green">Complete</Badge>
                        )}
                      </td>
                      <td className="px-4 py-3 text-right space-x-2">
                        <Button
                          type="button"
                          variant="outlineDark"
                          size="sm"
                          onClick={() => openEditProject(p)}
                        >
                          Edit
                        </Button>
                        <Button
                          type="button"
                          variant="danger"
                          size="sm"
                          onClick={() => handleDeleteProject(p.id, p.title)}
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ENQUIRIES TAB */}
        {tab === "enquiries" && (
          <div className="space-y-4">
            {enquiries.length === 0 ? (
              <div className="rounded-lg border border-line bg-white p-8 text-center text-sm text-ink-500">
                No customer enquiries recorded yet.
              </div>
            ) : (
              enquiries.map((enq) => (
                <div key={enq.id} className="rounded-lg border border-line bg-white p-5 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <span className="font-serif text-lg font-bold text-navy-950">
                        {enq.fullName}
                      </span>{" "}
                      <span className="text-xs text-ink-500">
                        ({enq.email}
                        {enq.phone ? ` · ${enq.phone}` : ""})
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant="gold">{enq.enquiryType}</Badge>
                      <Badge variant="navy">{enq.status}</Badge>
                    </div>
                  </div>
                  {enq.project && (
                    <p className="text-xs font-semibold text-gold-600">
                      Project: {enq.project.title}
                    </p>
                  )}
                  <p className="text-sm text-ink-700">{enq.message}</p>
                  <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-line">
                    <Select
                      aria-label={`Status for ${enq.fullName}`}
                      className="w-full sm:w-40 h-9 text-xs"
                      value={enq.status}
                      onChange={(e) =>
                        handleUpdateEnquiry(enq.id, e.target.value, enq.adminNotes || "")
                      }
                    >
                      <option value="NEW">NEW</option>
                      <option value="CONTACTED">CONTACTED</option>
                      <option value="QUALIFIED">QUALIFIED</option>
                      <option value="CLOSED">CLOSED</option>
                      <option value="SPAM">SPAM</option>
                    </Select>
                    <Input
                      aria-label={`Admin notes for ${enq.fullName}`}
                      className="w-full sm:flex-1 sm:min-w-[200px] h-9 text-xs"
                      placeholder="Internal admin notes..."
                      value={enq.adminNotes || ""}
                      onChange={(e) => {
                        const notes = e.target.value;
                        setEnquiries((prev) =>
                          prev.map((item) =>
                            item.id === enq.id ? { ...item, adminNotes: notes } : item
                          )
                        );
                      }}
                    />
                    <Button
                      type="button"
                      variant="outlineDark"
                      size="sm"
                      onClick={() =>
                        handleUpdateEnquiry(enq.id, enq.status, enq.adminNotes || "")
                      }
                    >
                      Save Note
                    </Button>
                    <Button
                      type="button"
                      variant="danger"
                      size="sm"
                      aria-label={`Delete enquiry from ${enq.fullName}`}
                      onClick={() => handleDeleteEnquiry(enq.id)}
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </Button>
                    <span className="text-xs text-ink-500 ml-auto">
                      {new Date(enq.createdAt).toLocaleString()}
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {/* CATEGORIES TAB */}
        {tab === "categories" && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <form
              onSubmit={handleCreateCategory}
              className="rounded-lg border border-line bg-white p-6 space-y-4"
            >
              <h2 className="font-serif text-xl font-bold text-navy-950">Add Property Category</h2>
              <Input
                required
                placeholder="Category name"
                value={catName}
                onChange={(e) => setCatName(e.target.value)}
              />
              <Input
                placeholder="Short description"
                value={catDesc}
                onChange={(e) => setCatDesc(e.target.value)}
              />
              <Button type="submit" variant="navy">
                Create Category
              </Button>
            </form>

            <div className="rounded-lg border border-line bg-white divide-y divide-line">
              {categories.map((cat) => (
                <div key={cat.id} className="flex items-center justify-between p-4">
                  <div>
                    <p className="font-semibold text-navy-950">{cat.name}</p>
                    <p className="text-xs text-ink-500">Slug: {cat.slug}</p>
                  </div>
                  <Button
                    type="button"
                    variant="danger"
                    size="sm"
                    onClick={() => handleDeleteCategory(cat.id)}
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </Button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TESTIMONIALS TAB */}
        {tab === "testimonials" && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <form
              onSubmit={handleCreateTestimonial}
              className="rounded-lg border border-line bg-white p-6 space-y-4"
            >
              <h2 className="font-serif text-xl font-bold text-navy-950">
                Add Verified Testimonial
              </h2>
              <Input
                required
                placeholder="Client Name"
                value={tName}
                onChange={(e) => setTName(e.target.value)}
              />
              <Input
                placeholder="Client Role / Title"
                value={tRole}
                onChange={(e) => setTRole(e.target.value)}
              />
              <Input
                placeholder="Company or City"
                value={tLocation}
                onChange={(e) => setTLocation(e.target.value)}
              />
              <Textarea
                required
                placeholder="Verified client quote..."
                value={tQuote}
                onChange={(e) => setTQuote(e.target.value)}
              />
              <Button type="submit" variant="navy">
                Publish Testimonial
              </Button>
            </form>

            <div className="space-y-3">
              {testimonials.map((t) => (
                <div
                  key={t.id}
                  className="rounded-lg border border-line bg-white p-5 flex flex-col sm:flex-row sm:items-start justify-between gap-4"
                >
                  <div className="min-w-0">
                    <Badge variant={t.isPublished ? "green" : "outline"} className="mb-2">
                      {t.isPublished ? "Published" : "Hidden"}
                    </Badge>
                    <p className="text-sm italic text-ink-700 mb-2">&ldquo;{t.quote}&rdquo;</p>
                    <p className="font-semibold text-navy-950 text-sm">{t.clientName}</p>
                  </div>
                  <div className="flex items-start gap-2 shrink-0">
                    <Button
                      type="button"
                      variant="outlineDark"
                      size="sm"
                      onClick={() => handleToggleTestimonial(t.id, !t.isPublished)}
                    >
                      {t.isPublished ? "Hide" : "Publish"}
                    </Button>
                    <Button
                      type="button"
                      variant="danger"
                      size="sm"
                      onClick={() => handleDeleteTestimonial(t.id)}
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* BLOGS TAB */}
        {tab === "blogs" && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <form
              onSubmit={handleCreateBlog}
              className="rounded-lg border border-line bg-white p-6 space-y-4"
            >
              <h2 className="font-serif text-xl font-bold text-navy-950">Publish Blog Article</h2>
              <Input
                required
                placeholder="Article Title"
                value={bTitle}
                onChange={(e) => setBTitle(e.target.value)}
              />
              <Select value={bCategoryId} onChange={(e) => setBCategoryId(e.target.value)}>
                {initialBlogCategories.map((bc) => (
                  <option key={bc.id} value={bc.id}>
                    {bc.name}
                  </option>
                ))}
              </Select>
              <Input
                placeholder="Cover Image URL (optional)"
                value={bCover}
                onChange={(e) => setBCover(e.target.value)}
              />
              <Textarea
                required
                placeholder="Short excerpt..."
                value={bExcerpt}
                onChange={(e) => setBExcerpt(e.target.value)}
              />
              <Textarea
                required
                placeholder="Full article content..."
                value={bContent}
                onChange={(e) => setBContent(e.target.value)}
                className="min-h-[160px]"
              />
              <label className="inline-flex items-center gap-2 text-xs font-medium">
                <input
                  type="checkbox"
                  checked={bPublished}
                  onChange={(e) => setBPublished(e.target.checked)}
                />
                Publish immediately
              </label>
              <div>
                <Button type="submit" variant="navy">
                  Save Article
                </Button>
              </div>
            </form>

            <div className="space-y-3">
              {blogs.map((b) => (
                <div
                  key={b.id}
                  className="rounded-lg border border-line bg-white p-5 flex flex-col sm:flex-row sm:items-start justify-between gap-4"
                >
                  <div className="min-w-0">
                    <Badge variant={b.isPublished ? "green" : "outline"} className="mb-1">
                      {b.isPublished ? "Published" : "Draft"}
                    </Badge>
                    <h3 className="font-serif text-lg font-bold text-navy-950">{b.title}</h3>
                    <p className="text-xs text-ink-500">{b.category.name}</p>
                  </div>
                  <div className="flex items-start gap-2 shrink-0">
                    <Button
                      type="button"
                      variant="outlineDark"
                      size="sm"
                      onClick={() => handleToggleBlog(b.id, !b.isPublished)}
                    >
                      {b.isPublished ? "Unpublish" : "Publish"}
                    </Button>
                    <Button
                      type="button"
                      variant="danger"
                      size="sm"
                      onClick={() => handleDeleteBlog(b.id)}
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* SETTINGS TAB */}
        {tab === "settings" && (
          <form
            onSubmit={handleSaveSettings}
            className="rounded-lg border border-line bg-white p-6 space-y-4 max-w-3xl"
          >
            <h2 className="font-serif text-xl font-bold text-navy-950">
              Website Content &amp; SEO Metadata
            </h2>
            {settingsList.map((setting, idx) => (
              <div key={setting.key}>
                <label className="mb-1 block text-xs font-semibold text-ink-700">
                  {setting.label || setting.key}
                </label>
                <Input
                  value={setting.value}
                  onChange={(e) => {
                    const val = e.target.value;
                    setSettingsList((prev) =>
                      prev.map((item, i) => (i === idx ? { ...item, value: val } : item))
                    );
                  }}
                />
              </div>
            ))}
            <Button type="submit" variant="navy">
              Save All Settings
            </Button>
          </form>
        )}
      </div>
    </div>
  );
}
