import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock3, MapPin, ShieldCheck } from "lucide-react";
import {
  BOOK_NOW_LINK,
  freshCuts,
  heroHighlights,
  heroImage,
  homeFeatureCards,
} from "@/lib/site-data";

export default function Home() {
  return (
    <div className="pb-20">
      <section className="relative isolate flex min-h-[90svh] items-end overflow-hidden border-b border-white/10">
        <Image
          src={heroImage.src}
          alt={heroImage.alt}
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(2,2,2,0.94)_5%,rgba(2,2,2,0.6)_42%,rgba(2,2,2,0.78)_100%)]" />
        <div className="absolute inset-x-0 bottom-0 h-56 bg-[linear-gradient(180deg,rgba(0,0,0,0)_0%,rgba(2,2,2,0.95)_100%)]" />

        <div className="section-shell relative z-10 grid gap-12 py-24 lg:grid-cols-[1.1fr_0.9fr] lg:py-32">
          <div className="max-w-3xl space-y-8">
            <div className="flex flex-wrap gap-3">
              <span className="eyebrow-chip">Urban Precision - Dark Mode</span>
              <span className="eyebrow-chip">Near Oju Odo Academy, Ibadan</span>
            </div>

            <div className="space-y-5">
              <p className="text-sm uppercase tracking-[0.42em] text-accent">
                Mercy Venture Barbing
              </p>
              <h1 className="font-display text-6xl uppercase leading-[0.88] tracking-[0.04em] text-white sm:text-7xl lg:text-[8.5rem]">
                Ibadan&apos;s
                <br />
                Sharpest Fades
              </h1>
              <p className="max-w-xl text-base leading-7 text-white/72 sm:text-lg">
                Precision cuts, rich beard detail, and camera-ready finishes
                for students, professionals, and style-heavy regulars who want
                a clean entrance every time.
              </p>
            </div>

            <div className="flex flex-col gap-4 sm:flex-row">
              <Link
                href={BOOK_NOW_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="cta-button"
              >
                Book Instantly on WhatsApp
                <ArrowRight className="size-4" />
              </Link>
              <Link href="/gallery" className="secondary-button">
                See the Lookbook
              </Link>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
            {heroHighlights.map((item) => (
              <article key={item.title} className="glass-card">
                <item.icon className="size-5 text-accent" />
                <h2 className="mt-5 font-display text-3xl uppercase tracking-[0.08em] text-white">
                  {item.title}
                </h2>
                <p className="mt-3 text-sm leading-6 text-white/68">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-shell pt-14">
        <div className="flex flex-col gap-5 pb-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="section-kicker">Fresh Cuts</p>
            <h2 className="section-title">Sharp visuals. Tight detail.</h2>
          </div>
          <p className="max-w-xl text-sm leading-6 text-white/60">
            A rolling preview of the silhouettes and finishes Mercy Venture
            Barbing is built to own around campus, on the street, and in the
            mirror.
          </p>
        </div>

        <div className="marquee-wrapper overflow-hidden rounded-[2rem] border border-white/10 bg-surface/90 py-5">
          <div className="marquee-track flex gap-4 px-4">
            {[...freshCuts, ...freshCuts].map((item, index) => (
              <article
                key={`${item.title}-${index}`}
                className="relative h-[18rem] min-w-[17rem] overflow-hidden rounded-[1.5rem] border border-white/10 bg-black sm:min-w-[20rem]"
              >
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  sizes="320px"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.05)_10%,rgba(0,0,0,0.82)_95%)]" />
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <p className="text-xs uppercase tracking-[0.32em] text-accent">
                    {item.label}
                  </p>
                  <h3 className="mt-2 font-display text-3xl uppercase tracking-[0.08em] text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-white/70">
                    {item.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-shell pt-16">
        <div className="flex flex-col gap-5 pb-7 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="section-kicker">Why Mercy Venture</p>
            <h2 className="section-title">Built for repeat bookings.</h2>
          </div>
          <div className="flex flex-wrap gap-4 text-sm text-white/60">
            <span className="inline-flex items-center gap-2">
              <MapPin className="size-4 text-accent" />
              Oju Odo Academy, Ibadan
            </span>
            <span className="inline-flex items-center gap-2">
              <Clock3 className="size-4 text-accent" />
              Open 8:00 AM - 8:00 PM
            </span>
            <span className="inline-flex items-center gap-2">
              <ShieldCheck className="size-4 text-accent" />
              Sanitized tools every session
            </span>
          </div>
        </div>

        <div className="grid gap-5 lg:grid-cols-3">
          {homeFeatureCards.map((card) => (
            <article
              key={card.title}
              className="group relative min-h-[25rem] overflow-hidden rounded-[2rem] border border-white/10"
            >
              <Image
                src={card.image}
                alt={card.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 33vw"
                className="object-cover transition duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(2,2,2,0.12)_10%,rgba(2,2,2,0.92)_92%)]" />
              <div className="absolute inset-x-0 bottom-0 p-6">
                <p className="text-xs uppercase tracking-[0.34em] text-accent">
                  {card.label}
                </p>
                <h3 className="mt-3 font-display text-4xl uppercase tracking-[0.08em] text-white">
                  {card.title}
                </h3>
                <p className="mt-3 max-w-sm text-sm leading-6 text-white/70">
                  {card.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
