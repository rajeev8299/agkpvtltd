import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  AlertTriangle,
  ArrowLeft,
  Building2,
  CalendarClock,
  CheckCircle2,
  Compass,
  Download,
  FileText,
  Layers,
  MapPin,
  MessageCircle,
  Ruler,
  ShieldCheck,
} from "lucide-react";
import {
  getProjectBySlug,
  getSimilarProjects,
  getSiteSettings,
} from "@/lib/data";
import { buildWhatsAppUrl, formatCurrency, getSiteUrl } from "@/lib/utils";
import { Badge } from "@/components/ui/card";
import { SmoothLink } from "@/components/navigation/smooth-link";
import { ProjectGallery } from "@/components/projects/project-gallery";
import { ProjectCard } from "@/components/projects/project-card";
import { EnquiryForm } from "@/components/forms/enquiry-form";
import { OfficeMap } from "@/components/maps/office-map";

export const revalidate = 60;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) return { title: "Project Not Found" };

  const title = project.seoTitle || `${project.title} — ${project.category.name}`;
  const description = project.seoDescription || project.shortDescription;
  const url = `${getSiteUrl()}/projects/${project.slug}`;

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      images: [project.heroImageUrl],
    },
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [project, settings] = await Promise.all([
    getProjectBySlug(slug),
    getSiteSettings(),
  ]);

  if (!project) notFound();

  const similarProjects = await getSimilarProjects(
    project.id,
    project.category.slug,
    3
  );

  const isDev = process.env.NODE_ENV === "development";
  const priceDisplay = project.startingPrice
    ? `From ${formatCurrency(project.startingPrice, project.currency)}`
    : project.priceDisplayNote || "Available Upon Request";

  const sizeDisplay =
    project.minSizeSqFt && project.maxSizeSqFt
      ? `${project.minSizeSqFt.toLocaleString()} – ${project.maxSizeSqFt.toLocaleString()} sq ft`
      : project.minSizeSqFt
      ? `From ${project.minSizeSqFt.toLocaleString()} sq ft`
      : "Pending Admin Completion";

  const locationDisplay =
    project.location.slug === "global-pending"
      ? "Location pending admin assignment"
      : [project.location.address, project.location.city, project.location.country]
          .filter(Boolean)
          .join(", ");

  const whatsappUrl = buildWhatsAppUrl(
    settings.whatsapp_number,
    `Hello AGK Advisory Team, I would like details, pricing, and brochure for ${project.title}.`
  );

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Residence",
    name: project.title,
    description: project.shortDescription,
    url: `${getSiteUrl()}/projects/${project.slug}`,
    image: project.heroImageUrl,
    ...(project.location.slug !== "global-pending"
      ? {
          address: {
            "@type": "PostalAddress",
            addressLocality: project.location.city,
            addressCountry: project.location.country,
            streetAddress: project.location.address || undefined,
          },
        }
      : {}),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Breadcrumb & Hero Summary */}
      <section className="bg-navy-950 py-12 sm:py-16 text-white">
        <div className="agk-container">
          <Link
            href="/projects"
            className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-white/70 hover:text-gold-400 mb-6"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            All Developments
          </Link>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <Badge variant="gold">{project.status}</Badge>
                {project.availabilityLabel && (
                  <Badge variant="navy" className="border border-white/20">
                    {project.availabilityLabel}
                  </Badge>
                )}
                <span className="text-xs font-semibold uppercase tracking-widest text-gold-400">
                  {project.category.name}
                </span>
              </div>
              <h1 className="agk-h1 font-bold text-white mb-3">
                {project.title}
              </h1>
              <p className="flex items-center gap-2 text-sm text-white/80">
                <MapPin className="h-4 w-4 text-gold-400 shrink-0" />
                {locationDisplay}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {project.brochureUrl ? (
                <a
                  href={project.brochureUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 items-center gap-2 rounded-lg bg-white px-5 text-xs font-semibold uppercase tracking-wider text-black hover:bg-[#f1f1f1] transition-colors"
                >
                  <Download className="h-4 w-4" />
                  Download Brochure
                </a>
              ) : (
                <SmoothLink
                  href="#project-enquiry"
                  className="inline-flex h-11 items-center gap-2 rounded-lg bg-white px-5 text-xs font-semibold uppercase tracking-wider text-black hover:bg-[#f1f1f1] transition-colors"
                >
                  <FileText className="h-4 w-4" />
                  Request Brochure
                </SmoothLink>
              )}
            </div>
          </div>
        </div>
      </section>

      {isDev && project.needsAdminCompletion && (
        <div className="border-b border-line bg-cream-200 py-3">
          <div className="agk-container flex flex-wrap items-center justify-between gap-2 text-xs text-black">
            <span className="flex items-center gap-2 font-medium">
              <AlertTriangle className="h-4 w-4 text-black shrink-0" />
              Development Notice: Some specifications (pricing, exact address, possession date,
              configurations, or approvals) are marked for Admin completion so no unverified facts
              are shown.
            </span>
            <Link href="/admin" className="font-semibold underline">
              Complete in Admin Dashboard →
            </Link>
          </div>
        </div>
      )}

      {/* Main Content */}
      <section className="py-12 sm:py-16">
        <div className="agk-container grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left 8 Columns */}
          <div className="lg:col-span-8 min-w-0 space-y-12">
            <ProjectGallery
              title={project.title}
              heroImageUrl={project.heroImageUrl}
              images={project.images}
            />

            {/* Quick Overview KPIs */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
              <div className="rounded-lg border border-line bg-cream-100 p-3.5 sm:p-4 min-w-0">
                <p className="text-[11px] font-bold uppercase tracking-wider text-ink-500">
                  Indicative Price
                </p>
                <p className="mt-1 font-sans text-sm sm:text-base font-bold text-black break-words">
                  {priceDisplay}
                </p>
              </div>
              <div className="rounded-lg border border-line bg-cream-100 p-3.5 sm:p-4 min-w-0">
                <p className="text-[11px] font-bold uppercase tracking-wider text-ink-500">
                  Area / Size
                </p>
                <p className="mt-1 font-sans text-sm sm:text-base font-bold text-black break-words">
                  {sizeDisplay}
                </p>
              </div>
              <div className="rounded-lg border border-line bg-cream-100 p-3.5 sm:p-4 min-w-0">
                <p className="text-[11px] font-bold uppercase tracking-wider text-ink-500">
                  Possession / Delivery
                </p>
                <p className="mt-1 font-sans text-sm sm:text-base font-bold text-black break-words">
                  {project.possessionDate || "Pending Admin Completion"}
                </p>
              </div>
              <div className="rounded-lg border border-line bg-cream-100 p-3.5 sm:p-4 min-w-0">
                <p className="text-[11px] font-bold uppercase tracking-wider text-ink-500">
                  Approvals
                </p>
                <p className="mt-1 font-sans text-sm sm:text-base font-bold text-black break-words">
                  {project.approvalStatus || "Pending Verification"}
                </p>
              </div>
            </div>

            {/* Project Description */}
            <div>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-navy-950 mb-4">
                Project Overview
              </h2>
              <p className="text-ink-700 leading-relaxed whitespace-pre-line">
                {project.fullDescription || project.shortDescription}
              </p>
            </div>

            {/* Specifications */}
            <div>
              <h2 className="font-serif text-2xl font-bold text-navy-950 mb-4 flex items-center gap-2">
                <Building2 className="h-5 w-5 text-gold-500" />
                Property Specifications
              </h2>
              {project.specifications && project.specifications.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {project.specifications.map((spec) => (
                    <div
                      key={spec.label}
                      className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 rounded-lg border border-line bg-cream-100 px-4 py-3 text-sm min-w-0"
                    >
                      <span className="text-ink-500 font-medium">{spec.label}</span>
                      <span className="font-semibold text-black break-words">{spec.value}</span>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="rounded-lg border border-dashed border-line bg-cream-100 p-5 text-sm text-ink-700">
                  Detailed engineering and structural specifications are verified per unit and are
                  pending admin entry or available upon direct advisory request.
                </div>
              )}
            </div>

            {/* Configurations */}
            <div>
              <h2 className="font-serif text-2xl font-bold text-navy-950 mb-4 flex items-center gap-2">
                <Layers className="h-5 w-5 text-gold-500" />
                Available Configurations
              </h2>
              {project.configurations.length > 0 ? (
                <div className="overflow-x-auto rounded-lg border border-line">
                  <table className="w-full text-left text-sm">
                    <thead className="bg-cream-100 text-xs uppercase tracking-wider text-ink-500 border-b border-line">
                      <tr>
                        <th className="px-4 py-3">Configuration</th>
                        <th className="px-4 py-3">Area</th>
                        <th className="px-4 py-3">Layout</th>
                        <th className="px-4 py-3">Price</th>
                        <th className="px-4 py-3">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-line">
                      {project.configurations.map((cfg) => (
                        <tr key={cfg.id}>
                          <td className="px-4 py-3 font-semibold text-navy-950">{cfg.name}</td>
                          <td className="px-4 py-3 text-ink-700">
                            {cfg.areaSqFt ? `${cfg.areaSqFt.toLocaleString()} sq ft` : "Upon Request"}
                          </td>
                          <td className="px-4 py-3 text-ink-700">
                            {[
                              cfg.bedrooms ? `${cfg.bedrooms} Bed` : null,
                              cfg.bathrooms ? `${cfg.bathrooms} Bath` : null,
                            ]
                              .filter(Boolean)
                              .join(" / ") || "Custom"}
                          </td>
                          <td className="px-4 py-3 text-ink-900 font-medium">
                            {formatCurrency(cfg.price, project.currency)}
                          </td>
                          <td className="px-4 py-3 text-ink-700">
                            {cfg.availability || project.availabilityLabel || "Inquire"}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="rounded-lg border border-dashed border-line bg-cream-100 p-5 text-sm text-ink-700">
                  Unit configuration schedules are pending admin completion. Contact our advisory
                  desk for floor plate availability.
                </div>
              )}
            </div>

            {/* Amenities */}
            <div>
              <h2 className="font-serif text-2xl font-bold text-navy-950 mb-4 flex items-center gap-2">
                <ShieldCheck className="h-5 w-5 text-gold-500" />
                Amenities &amp; Features
              </h2>
              {project.amenities.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                  {project.amenities.map((amenity) => (
                    <div
                      key={amenity.id}
                      className="flex items-start gap-2.5 rounded-lg border border-line bg-white p-3.5 text-sm"
                    >
                      <CheckCircle2 className="h-4 w-4 text-black shrink-0 mt-0.5" />
                      <div>
                        <p className="font-semibold text-black">{amenity.name}</p>
                        {amenity.description && (
                          <p className="text-xs text-ink-500 mt-0.5">{amenity.description}</p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="rounded-lg border border-dashed border-line bg-cream-100 p-5 text-sm text-ink-700">
                  Curated amenity schedule is pending admin completion.
                </div>
              )}
            </div>

            {/* Floor Plans */}
            <div>
              <h2 className="font-serif text-2xl font-bold text-navy-950 mb-4 flex items-center gap-2">
                <Ruler className="h-5 w-5 text-gold-500" />
                Floor Plans
              </h2>
              {project.floorPlanUrl ? (
                <div className="rounded-lg border border-line bg-white p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <p className="font-semibold text-black">Architectural Floor Plan Pack</p>
                    <p className="text-xs text-ink-500">
                      Download or inspect verified floor plans for {project.title}.
                    </p>
                  </div>
                  <a
                    href={project.floorPlanUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-10 items-center gap-2 rounded-lg bg-black px-4 text-xs font-semibold text-white hover:bg-[#262626] transition-colors"
                  >
                    <Download className="h-4 w-4" />
                    View Floor Plan
                  </a>
                </div>
              ) : (
                <div className="rounded-lg border border-dashed border-line bg-cream-100 p-5 text-sm text-ink-700">
                  Floor plans are provided privately upon request or once published by an
                  administrator.
                </div>
              )}
            </div>

            {/* Location Map & Nearby Facilities */}
            <div>
              <h2 className="font-serif text-2xl font-bold text-navy-950 mb-4 flex items-center gap-2">
                <Compass className="h-5 w-5 text-gold-500" />
                Location &amp; Connectivity
              </h2>
              {project.location.slug !== "global-pending" ||
              project.mapEmbedUrl ||
              (project.latitude && project.longitude) ? (
                <OfficeMap
                  customPoint={{
                    title: project.title,
                    address: locationDisplay,
                    latitude: project.latitude ?? project.location.latitude,
                    longitude: project.longitude ?? project.location.longitude,
                    mapEmbedUrl: project.mapEmbedUrl,
                  }}
                />
              ) : (
                <div className="rounded-lg border border-dashed border-line bg-cream-100 p-6 text-sm text-ink-700">
                  <p className="font-semibold text-black mb-1">
                    Location Coordinates Pending Admin Assignment
                  </p>
                  <p>
                    Exact site address and map pin for {project.title} have not yet been assigned in
                    the Admin Dashboard. Contact our regional offices in London, Tokyo, or Lisbon
                    for private site briefing.
                  </p>
                </div>
              )}

              {project.nearbyFacilities && project.nearbyFacilities.length > 0 && (
                <div className="mt-6">
                  <h3 className="font-serif text-lg font-bold text-navy-950 mb-3">
                    Nearby Landmarks &amp; Facilities
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {project.nearbyFacilities.map((f, idx) => (
                      <div
                        key={`${f.name}-${idx}`}
                        className="flex items-center justify-between rounded-lg border border-line bg-white px-4 py-2.5 text-sm"
                      >
                        <span className="font-medium text-navy-950">{f.name}</span>
                        {f.distance && <span className="text-xs text-ink-500">{f.distance}</span>}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Right 4 Columns — Sticky Enquiry Box */}
          <aside id="project-enquiry" className="scroll-mt-24 lg:col-span-4 lg:sticky lg:top-24 space-y-6">
            <div className="rounded-lg border border-line bg-cream-100 p-5 space-y-3">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-ink-500">
                <CalendarClock className="h-4 w-4 text-black" />
                Project Status
              </div>
              <p className="font-serif text-xl font-bold text-black">
                {project.status}
                {project.availabilityLabel ? ` · ${project.availabilityLabel}` : ""}
              </p>
              <p className="text-xs text-ink-700">
                Request official floor plans, pricing schedule, or a private consultation with an
                AGK specialist.
              </p>
              {whatsappUrl && (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-black px-4 text-xs font-semibold text-white hover:bg-[#262626] transition-colors"
                >
                  <MessageCircle className="h-4 w-4" />
                  Enquire on WhatsApp
                </a>
              )}
            </div>

            <EnquiryForm
              title={`Enquire About ${project.title}`}
              subtitle="Direct routing to AGK's development advisory desk."
              defaultType="PROJECT"
              defaultProjectId={project.id}
              showProjectSelect={false}
              sourcePage={`/projects/${project.slug}`}
            />
          </aside>
        </div>
      </section>

      {/* Similar Properties */}
      {similarProjects.length > 0 && (
        <section className="py-16 bg-cream-100 border-t border-line">
          <div className="agk-container">
            <span className="agk-eyebrow mb-2">Continue Exploring</span>
            <h2 className="font-serif text-3xl font-bold text-navy-950 mb-8">
              Similar Developments
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {similarProjects.map((p) => (
                <ProjectCard key={p.id} project={p} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
