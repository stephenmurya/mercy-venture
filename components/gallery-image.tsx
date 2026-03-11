import Image from "next/image";

type GalleryImageProps = {
  alt: string;
  description: string;
  heightClass: string;
  image: string;
  priority?: boolean;
  title: string;
};

export function GalleryImage({
  alt,
  description,
  heightClass,
  image,
  priority = false,
  title,
}: GalleryImageProps) {
  return (
    <article className="group mb-4 break-inside-avoid overflow-hidden rounded-[1.7rem] border border-white/10 bg-surface">
      <div className={`relative overflow-hidden ${heightClass}`}>
        <Image
          src={image}
          alt={alt}
          fill
          priority={priority}
          sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw"
          className="object-cover transition duration-700 group-hover:scale-[1.03]"
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(2,2,2,0.08)_15%,rgba(2,2,2,0.82)_100%)]" />
        <div className="absolute inset-x-0 bottom-0 p-5">
          <h2 className="font-display text-3xl uppercase tracking-[0.08em] text-white">
            {title}
          </h2>
          <p className="mt-2 max-w-sm text-sm leading-6 text-white/68">
            {description}
          </p>
        </div>
      </div>
    </article>
  );
}
