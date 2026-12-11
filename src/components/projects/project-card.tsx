import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import type { PublicProjectDTO } from "@/lib/baseline-data";
import { formatCurrency } from "@/lib/utils";
import { Badge } from "@/components/ui/card";

const STATUS_LABELS: Record<PublicProjectDTO["status"], string> = {
  ONGOING: "Ongoing",
  UPCOMING: "Upcoming",
  COMPLETED: "Completed",
};

export function ProjectCard({ project }: { project: PublicProjectDTO }) {
  const showDevMarker =
    process.env.NODE_ENV === "development" && project.needsAdminCompletion;

  const formattedPrice = project.startingPrice
    ? `From ${formatCurrency(project.startingPrice, project.currency)}`
    : project.priceDisplayNote || "Price Available Upon Request";

  const locationText =
    project.location.slug === "global-pending"
      ? "Location pending admin completion"
      : `${project.location.city}, ${project.location.country}`;

  return (
    <article className="agk-card-container group flex flex-col overflow-hidden rounded-lg border border-line bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#171717]">
        <Image
          src={project.heroImageUrl}
          alt={project.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
          <Badge variant="navy">{STATUS_LABELS[project.status]}</Badge>
          {project.availabilityLabel && (
            <Badge variant="gold">{project.availabilityLabel}</Badge>
          )}
        </div>
        {showDevMarker && (
          <div className="absolute bottom-3 left-3">
            <Badge variant="amber">Admin Completion Needed</Badge>
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center justify-between gap-2 mb-2">
          <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-ink-500">
            {project.category.name}
          </span>
          <span className="text-xs font-medium text-ink-500">{formattedPrice}</span>
        </div>

        <h3 className="font-serif text-xl font-bold text-black mb-2 group-hover:underline">
          <Link href={`/projects/${project.slug}`}>{project.title}</Link>
        </h3>

        <p className="flex items-center gap-1.5 text-xs text-ink-500 mb-3">
          <MapPin className="h-3.5 w-3.5 text-black shrink-0" />
          <span>{locationText}</span>
        </p>

        <p className="text-sm text-ink-700 leading-relaxed mb-4 line-clamp-3 flex-1">
          {project.shortDescription}
        </p>

        {project.amenities.length > 0 && (
          <div className="mb-4 flex flex-wrap gap-1.5">
            {project.amenities.slice(0, 3).map((amenity) => (
              <span
                key={amenity.id}
                className="rounded-md bg-cream-100 px-2 py-0.5 text-[11px] text-ink-700 border border-line"
              >
                {amenity.name}
              </span>
            ))}
          </div>
        )}

        <div className="pt-4 border-t border-line agk-card-footer">
          <Link
            href={`/projects/${project.slug}`}
            className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-black hover:underline"
          >
            View Details
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
          <Link
            href={`/contact?project=${encodeURIComponent(project.slug)}`}
            className="rounded-lg border border-[#d4d4d4] bg-white px-3.5 py-2 text-xs font-semibold text-black hover:bg-cream-200 hover:border-black transition-colors"
          >
            Enquire Now
          </Link>
        </div>
      </div>
    </article>
  );
}
