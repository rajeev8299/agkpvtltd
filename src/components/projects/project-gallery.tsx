"use client";

import * as React from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

interface GalleryImage {
  id: string;
  url: string;
  altText: string;
  caption: string | null;
}

export function ProjectGallery({
  title,
  heroImageUrl,
  images,
}: {
  title: string;
  heroImageUrl: string;
  images: GalleryImage[];
}) {
  const allImages: GalleryImage[] = React.useMemo(() => {
    if (images.length > 0) return images;
    return [{ id: "hero", url: heroImageUrl, altText: title, caption: title }];
  }, [heroImageUrl, images, title]);

  const [activeIndex, setActiveIndex] = React.useState(0);
  const active = allImages[activeIndex] ?? allImages[0]!;

  return (
    <div className="space-y-3">
      <div className="relative aspect-[4/3] sm:aspect-[16/10] w-full overflow-hidden rounded-lg bg-[#171717]">
        <Image
          src={active.url}
          alt={active.altText || title}
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 65vw"
          className="object-cover"
        />
        {active.caption && (
          <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/85 to-transparent px-5 py-4 text-xs text-white/90">
            {active.caption}
          </div>
        )}
      </div>

      {allImages.length > 1 && (
        <div className="grid grid-cols-4 sm:grid-cols-6 gap-2.5">
          {allImages.map((img, idx) => (
            <button
              key={img.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className={cn(
                "relative aspect-[4/3] w-full overflow-hidden rounded-lg border-2 transition-all cursor-pointer",
                idx === activeIndex
                  ? "border-black ring-1 ring-black"
                  : "border-transparent opacity-70 hover:opacity-100"
              )}
            >
              <Image
                src={img.url}
                alt={img.altText || `${title} thumbnail ${idx + 1}`}
                fill
                sizes="150px"
                className="object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
