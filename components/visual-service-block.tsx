import Image from "next/image";

type VisualServiceBlockProps = {
  alt: string;
  bullets: string[];
  description: string;
  duration: string;
  image: string;
  label: string;
  price: string;
  reversed?: boolean;
  slug: string;
  title: string;
};

export function VisualServiceBlock({
  alt,
  bullets,
  description,
  duration,
  image,
  label,
  price,
  reversed = false,
  slug,
  title,
}: VisualServiceBlockProps) {
  return (
    <article
      id={slug}
      className="grid gap-6 rounded-[2rem] border border-white/10 bg-surface p-4 sm:p-5 lg:grid-cols-[1.02fr_0.98fr] lg:p-6"
    >
      <div
        className={`relative min-h-[22rem] overflow-hidden rounded-[1.6rem] border border-white/10 ${
          reversed ? "lg:order-2" : ""
        }`}
      >
        <Image
          src={image}
          alt={alt}
          fill
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(2,2,2,0.04)_18%,rgba(2,2,2,0.85)_96%)]" />
      </div>

      <div className={`flex flex-col justify-center ${reversed ? "lg:order-1" : ""}`}>
        <span className="eyebrow-chip w-fit">{label}</span>
        <h2 className="mt-5 font-display text-5xl uppercase leading-[0.9] tracking-[0.06em] text-white sm:text-6xl">
          {title}
        </h2>
        <p className="mt-4 max-w-2xl text-sm leading-7 text-white/68 sm:text-base">
          {description}
        </p>

        <div className="mt-5 flex flex-wrap gap-3">
          <span className="rounded-full border border-accent/25 bg-accent/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.26em] text-accent">
            {price}
          </span>
          <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-semibold uppercase tracking-[0.26em] text-white/72">
            {duration}
          </span>
        </div>

        <ul className="mt-6 grid gap-3">
          {bullets.map((bullet) => (
            <li
              key={bullet}
              className="flex items-start gap-3 rounded-[1rem] border border-white/8 bg-white/4 px-4 py-3 text-sm leading-6 text-white/70"
            >
              <span className="mt-2 size-2 shrink-0 rounded-full bg-accent" />
              <span>{bullet}</span>
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
