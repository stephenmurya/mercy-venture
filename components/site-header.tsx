"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowRight, Scissors } from "lucide-react";
import { BOOK_NOW_LINK, navigationLinks } from "@/lib/site-data";

export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-white/10 bg-black/88 backdrop-blur-2xl"
          : "bg-[linear-gradient(180deg,rgba(0,0,0,0.8)_0%,rgba(0,0,0,0.28)_55%,rgba(0,0,0,0)_100%)]"
      }`}
    >
      <div className="section-shell py-4">
        <div className="flex flex-col gap-4 rounded-[1.75rem] border border-white/10 bg-black/35 px-4 py-4 backdrop-blur-xl sm:px-5 lg:flex-row lg:items-center lg:justify-between">
          <Link href="/" className="flex items-center gap-3">
            <span className="flex size-11 items-center justify-center rounded-full border border-white/12 bg-white/6">
              <Scissors className="size-5 text-accent" />
            </span>
            <span>
              <span className="block font-display text-3xl uppercase tracking-[0.09em] text-white">
                Mercy Venture
              </span>
              <span className="block text-[0.68rem] uppercase tracking-[0.3em] text-white/50">
                Premium Barbing in Ibadan
              </span>
            </span>
          </Link>

          <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
            <nav className="flex flex-wrap gap-2">
              {navigationLinks.map((item) => {
                const isActive =
                  item.href === "/"
                    ? pathname === item.href
                    : pathname.startsWith(item.href);

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.26em] ${
                      isActive
                        ? "bg-white text-black"
                        : "border border-white/10 bg-white/4 text-white/72 hover:border-white/18 hover:bg-white/8"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            <Link
              href={BOOK_NOW_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="cta-button w-full sm:w-auto"
            >
              Book a Chair
              <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
