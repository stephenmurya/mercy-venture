import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { GalleryImage } from "@/components/gallery-image";
import { BOOK_NOW_LINK, galleryImages } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "A dense masonry lookbook of fades, twists, dreadlock grooming, beard detail, and modern black male grooming styles.",
};

export default function GalleryPage() {
  return (
    <div className="pb-20">
      <section className="section-shell pt-20 pb-10">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl space-y-5">
            <span className="eyebrow-chip">The Lookbook</span>
            <h1 className="font-display text-6xl uppercase leading-[0.88] tracking-[0.05em] text-white sm:text-7xl lg:text-[7rem]">
              Dense cuts.
              <br />
              Zero fluff.
            </h1>
            <p className="max-w-2xl text-base leading-7 text-white/68 sm:text-lg">
              This grid is deliberately heavy on tight close-ups, texture, and
              blade detail so the work speaks before the copy does.
            </p>
          </div>

          <Link
            href={BOOK_NOW_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="cta-button"
          >
            Book a Chair
            <ArrowRight className="size-4" />
          </Link>
        </div>
      </section>

      <section className="section-shell">
        <div className="columns-1 gap-4 sm:columns-2 xl:columns-3">
          {galleryImages.map((item, index) => (
            <GalleryImage
              key={item.title}
              {...item}
              priority={index < 3}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
