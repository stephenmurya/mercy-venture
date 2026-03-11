import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Clock3, Scissors } from "lucide-react";
import { VisualServiceBlock } from "@/components/visual-service-block";
import { BOOK_NOW_LINK, serviceBlocks } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore Mercy Venture Barbing services, from signature fades and beard sculpting to dreadlock care and student combos.",
};

export default function ServicesPage() {
  return (
    <div className="pb-20">
      <section className="section-shell pt-20 pb-12">
        <div className="max-w-3xl space-y-6">
          <span className="eyebrow-chip">The Menu</span>
          <h1 className="font-display text-6xl uppercase leading-[0.88] tracking-[0.05em] text-white sm:text-7xl lg:text-[7rem]">
            Visualized service
            <br />
            categories
          </h1>
          <p className="max-w-2xl text-base leading-7 text-white/68 sm:text-lg">
            Big-image service blocks keep the focus on finish, texture, and
            grooming precision. Pricing is simple, local, and built for quick
            decisions on mobile.
          </p>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-3">
          <article className="glass-card">
            <Scissors className="size-5 text-accent" />
            <h2 className="mt-4 font-display text-3xl uppercase tracking-[0.08em] text-white">
              Precision First
            </h2>
            <p className="mt-2 text-sm leading-6 text-white/68">
              Every major service includes crisp temple work, neckline cleanup,
              and a styled finish.
            </p>
          </article>
          <article className="glass-card">
            <Clock3 className="size-5 text-accent" />
            <h2 className="mt-4 font-display text-3xl uppercase tracking-[0.08em] text-white">
              Student Friendly
            </h2>
            <p className="mt-2 text-sm leading-6 text-white/68">
              Rates stay competitive for the Oju Odo and campus crowd without
              losing the premium visual standard.
            </p>
          </article>
          <article className="glass-card">
            <ArrowRight className="size-5 text-accent" />
            <h2 className="mt-4 font-display text-3xl uppercase tracking-[0.08em] text-white">
              Fast Booking
            </h2>
            <p className="mt-2 text-sm leading-6 text-white/68">
              Find the cut, tap the CTA, and jump straight into WhatsApp with a
              pre-filled booking prompt.
            </p>
          </article>
        </div>
      </section>

      <section className="section-shell space-y-8">
        {serviceBlocks.map((service, index) => (
          <VisualServiceBlock
            key={service.slug}
            {...service}
            reversed={index % 2 === 1}
          />
        ))}
      </section>

      <section className="section-shell pt-16">
        <div className="rounded-[2rem] border border-white/10 bg-surface-strong px-6 py-8 sm:px-8 lg:flex lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <p className="section-kicker">Need a quick option?</p>
            <h2 className="mt-2 font-display text-5xl uppercase leading-[0.9] tracking-[0.06em] text-white">
              Student combo. Fade plus beard lineup.
            </h2>
            <p className="mt-3 text-sm leading-6 text-white/66">
              One of the strongest repeat-booking packages on the site because
              it solves the everyday need fast and still lands clean on camera.
            </p>
          </div>

          <div className="mt-6 flex flex-col gap-4 sm:flex-row lg:mt-0">
            <Link
              href={BOOK_NOW_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="cta-button"
            >
              Book a Chair
              <ArrowRight className="size-4" />
            </Link>
            <Link href="/connect" className="secondary-button">
              Visit the Shop
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
