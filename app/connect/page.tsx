import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Clock, MapPin, Phone, Send } from "lucide-react";
import { ConnectForm } from "@/components/connect-form";
import {
  BOOKING_PHONE_DISPLAY,
  BOOK_NOW_LINK,
  connectImage,
  hours,
  physicalAddress,
} from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Connect",
  description:
    "Find Mercy Venture Barbing near Oju Odo Academy, Ibadan, and book instantly through WhatsApp.",
};

export default function ConnectPage() {
  return (
    <div className="pb-20">
      <section className="section-shell pt-20">
        <div className="grid gap-6 xl:grid-cols-[1.05fr_0.95fr]">
          <article className="relative min-h-[32rem] overflow-hidden rounded-[2rem] border border-white/10">
            <Image
              src={connectImage.src}
              alt={connectImage.alt}
              fill
              priority
              className="object-cover"
              sizes="(max-width: 1280px) 100vw, 55vw"
            />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(2,2,2,0.1)_18%,rgba(2,2,2,0.9)_92%)]" />
            <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
              <p className="text-xs uppercase tracking-[0.34em] text-accent">
                Location + Booking
              </p>
              <h1 className="mt-3 font-display text-5xl uppercase leading-[0.9] tracking-[0.08em] text-white sm:text-6xl">
                Walk in sharp.
                <br />
                Book even faster.
              </h1>
              <p className="mt-3 max-w-lg text-sm leading-6 text-white/68">
                Mercy Venture Barbing is positioned for the Oju Odo Academy and
                student corridor crowd, with booking designed to finish in one
                WhatsApp tap.
              </p>
            </div>
          </article>

          <div className="glass-card p-0">
            <div className="border-b border-white/10 px-6 py-6 sm:px-8">
              <span className="eyebrow-chip">Clean Inquiry Form</span>
              <h2 className="mt-4 font-display text-5xl uppercase leading-[0.9] tracking-[0.06em] text-white">
                Reserve your chair
              </h2>
              <p className="mt-3 text-sm leading-6 text-white/66">
                Fill the details, submit, and the site opens a pre-written
                WhatsApp booking message with your requested service.
              </p>
            </div>
            <ConnectForm />
          </div>
        </div>
      </section>

      <section className="section-shell pt-10">
        <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
          <div className="overflow-hidden rounded-[2rem] border border-white/10 bg-surface">
            <div className="border-b border-white/10 px-6 py-5">
              <p className="section-kicker">Map Focus</p>
              <h2 className="mt-2 font-display text-4xl uppercase tracking-[0.06em] text-white">
                Oju Odo Academy, Ibadan
              </h2>
            </div>
            <div className="h-[22rem] w-full">
              <iframe
                title="Map showing Mercy Venture Barbing near Oju Odo Academy, Ibadan"
                src="https://www.google.com/maps?q=Oju%20Odo%20Academy%2C%20Ibadan&output=embed"
                className="h-full w-full border-0 grayscale"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          <div className="grid gap-4">
            <article className="glass-card">
              <MapPin className="size-5 text-accent" />
              <h3 className="mt-4 font-display text-3xl uppercase tracking-[0.08em] text-white">
                Find the shop
              </h3>
              <p className="mt-3 text-sm leading-6 text-white/68">
                {physicalAddress}
              </p>
            </article>

            <article className="glass-card">
              <Clock className="size-5 text-accent" />
              <h3 className="mt-4 font-display text-3xl uppercase tracking-[0.08em] text-white">
                Operating hours
              </h3>
              <p className="mt-3 whitespace-pre-line text-sm leading-6 text-white/68">
                {hours}
              </p>
            </article>

            <article className="glass-card">
              <Phone className="size-5 text-accent" />
              <h3 className="mt-4 font-display text-3xl uppercase tracking-[0.08em] text-white">
                Direct WhatsApp
              </h3>
              <p className="mt-3 text-sm leading-6 text-white/68">
                {BOOKING_PHONE_DISPLAY}
              </p>
              <Link
                href={BOOK_NOW_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="cta-button mt-6 w-full sm:w-auto"
              >
                Book Instantly via WhatsApp
                <Send className="size-4" />
              </Link>
            </article>
          </div>
        </div>
      </section>
    </div>
  );
}
