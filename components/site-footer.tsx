import Link from "next/link";
import { Clock3, Instagram, MapPin, Phone, Scissors } from "lucide-react";
import {
  BOOKING_PHONE_DISPLAY,
  BOOK_NOW_LINK,
  hours,
  instagramHandle,
  instagramUrl,
  physicalAddress,
} from "@/lib/site-data";

export function SiteFooter() {
  return (
    <footer className="border-t border-white/10 bg-black/80 py-10">
      <div className="section-shell grid gap-8 lg:grid-cols-[1.1fr_0.9fr_0.8fr]">
        <div>
          <div className="flex items-center gap-3">
            <span className="flex size-11 items-center justify-center rounded-full border border-white/12 bg-white/6">
              <Scissors className="size-5 text-accent" />
            </span>
            <div>
              <p className="font-display text-3xl uppercase tracking-[0.08em] text-white">
                Mercy Venture
              </p>
              <p className="text-[0.7rem] uppercase tracking-[0.28em] text-white/48">
                Barbing
              </p>
            </div>
          </div>
          <p className="mt-4 max-w-md text-sm leading-6 text-white/62">
            Cinematic cuts, tight lineups, and WhatsApp-first booking for the
            Oju Odo Academy and wider Ibadan crowd.
          </p>
        </div>

        <div className="grid gap-4">
          <div className="flex items-start gap-3 text-sm text-white/68">
            <MapPin className="mt-0.5 size-4 shrink-0 text-accent" />
            <span>{physicalAddress}</span>
          </div>
          <div className="flex items-start gap-3 text-sm text-white/68">
            <Clock3 className="mt-0.5 size-4 shrink-0 text-accent" />
            <span className="whitespace-pre-line">{hours}</span>
          </div>
          <div className="flex items-start gap-3 text-sm text-white/68">
            <Phone className="mt-0.5 size-4 shrink-0 text-accent" />
            <Link
              href={BOOK_NOW_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white"
            >
              {BOOKING_PHONE_DISPLAY}
            </Link>
          </div>
        </div>

        <div className="grid gap-3">
          <Link
            href={instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/4 px-4 py-3 text-sm text-white/72 hover:border-white/20 hover:bg-white/7"
          >
            <Instagram className="size-4 text-accent" />
            {instagramHandle}
          </Link>
          <Link
            href={BOOK_NOW_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="cta-button w-full justify-center"
          >
            Book a Chair
          </Link>
        </div>
      </div>
    </footer>
  );
}
