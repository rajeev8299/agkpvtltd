"use client";

import * as React from "react";
import { ExternalLink, MapPin } from "lucide-react";
import { VERIFIED_OFFICES } from "@/lib/baseline-data";
import { cn } from "@/lib/utils";

interface OfficeMapProps {
  initialOfficeId?: string;
  customPoint?: {
    title: string;
    address: string;
    latitude?: number | null;
    longitude?: number | null;
    mapEmbedUrl?: string | null;
  };
}

export function OfficeMap({ initialOfficeId, customPoint }: OfficeMapProps) {
  const [selectedId, setSelectedId] = React.useState(
    initialOfficeId && VERIFIED_OFFICES.some((o) => o.id === initialOfficeId)
      ? initialOfficeId
      : VERIFIED_OFFICES[0]!.id
  );

  const selectedOffice =
    VERIFIED_OFFICES.find((o) => o.id === selectedId) ?? VERIFIED_OFFICES[0]!;

  const mapsApiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;

  if (customPoint) {
    const query =
      customPoint.latitude && customPoint.longitude
        ? `${customPoint.latitude},${customPoint.longitude}`
        : encodeURIComponent(customPoint.address || customPoint.title);

    const embedSrc =
      customPoint.mapEmbedUrl ||
      (mapsApiKey
        ? `https://www.google.com/maps/embed/v1/place?key=${encodeURIComponent(mapsApiKey)}&q=${query}`
        : `https://maps.google.com/maps?q=${query}&z=14&output=embed`);

    return (
      <div className="overflow-hidden rounded-lg border border-line bg-cream-100">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line bg-white px-5 py-3.5">
          <div className="flex items-center gap-2 text-sm font-medium text-black">
            <MapPin className="h-4 w-4 text-black" />
            <span>{customPoint.address || customPoint.title}</span>
          </div>
          <a
            href={`https://www.google.com/maps/search/?api=1&query=${query}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-xs font-semibold text-black hover:underline"
          >
            Open in Google Maps
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>
        <div className="relative h-[clamp(260px,42vw,420px)] w-full bg-cream-200">
          <iframe
            title={`Map of ${customPoint.title}`}
            src={embedSrc}
            className="h-full w-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    );
  }

  const query = `${selectedOffice.latitude},${selectedOffice.longitude}`;
  const embedSrc = mapsApiKey
    ? `https://www.google.com/maps/embed/v1/place?key=${encodeURIComponent(mapsApiKey)}&q=${encodeURIComponent(selectedOffice.address)}`
    : `https://maps.google.com/maps?q=${query}&z=15&output=embed`;

  return (
    <div className="overflow-hidden rounded-lg border border-line bg-white shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line bg-cream-100 px-5 py-4">
        <div className="flex flex-wrap gap-2">
          {VERIFIED_OFFICES.map((office) => (
            <button
              key={office.id}
              type="button"
              onClick={() => setSelectedId(office.id)}
              className={cn(
                "rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer",
                office.id === selectedOffice.id
                  ? "bg-black text-white border border-black"
                  : "border border-[#d4d4d4] bg-white text-black hover:bg-cream-200"
              )}
            >
              {office.name}
            </button>
          ))}
        </div>

        <a
          href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(selectedOffice.address)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-black hover:underline min-w-0 break-words"
        >
          <MapPin className="h-3.5 w-3.5 shrink-0" />
          <span className="min-w-0">{selectedOffice.address}</span>
          <ExternalLink className="h-3.5 w-3.5 shrink-0" />
        </a>
      </div>

      <div className="relative h-[clamp(260px,42vw,440px)] w-full bg-cream-200">
        <iframe
          title={`Map of ${selectedOffice.name}`}
          src={embedSrc}
          className="h-full w-full border-0"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
    </div>
  );
}
