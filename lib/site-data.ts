import {
  Clock3,
  MapPin,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";

type HeroHighlight = {
  description: string;
  icon: LucideIcon;
  title: string;
};

type ImageCard = {
  alt: string;
  description: string;
  image: string;
  label: string;
  title: string;
};

type ServiceBlock = {
  alt: string;
  bullets: string[];
  description: string;
  duration: string;
  image: string;
  label: string;
  price: string;
  slug: string;
  title: string;
};

type GalleryCard = {
  alt: string;
  description: string;
  heightClass: string;
  image: string;
  title: string;
};

const WHATSAPP_NUMBER = (
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "2340000000000"
).replace(/\D/g, "");

export const BOOKING_PHONE_DISPLAY =
  process.env.NEXT_PUBLIC_WHATSAPP_DISPLAY ?? "+234 000 000 0000";

export const instagramHandle =
  process.env.NEXT_PUBLIC_INSTAGRAM_HANDLE ?? "@mercyventurebarbing";

export const instagramUrl =
  process.env.NEXT_PUBLIC_INSTAGRAM_URL ??
  "https://instagram.com/mercyventurebarbing";

export const physicalAddress = "Near Oju Odo Academy, Ibadan";

export const hours = "Mon - Sat: 8:00 AM - 8:00 PM\nSun: 12:00 PM - 6:00 PM";

export function buildWhatsAppLink(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const BOOK_NOW_LINK = buildWhatsAppLink(
  "Hello Mercy Venture Barbing, I want to book a chair.",
);

export const navigationLinks = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/gallery", label: "Gallery" },
  { href: "/connect", label: "Connect" },
];

export const bookingServices = [
  "Signature Fade",
  "Beard Sculpting",
  "Dreadlock Retwist",
  "Kids Sharp Cut",
  "Student Combo",
];

export const heroImage = {
  src: "https://images.pexels.com/photos/19705630/pexels-photo-19705630.png?auto=compress&cs=tinysrgb&w=1600",
  alt: "Studio portrait of a stylish Black man with a sharp haircut and groomed beard against a dark background.",
};

export const connectImage = {
  src: "https://images.pexels.com/photos/7697393/pexels-photo-7697393.jpeg?auto=compress&cs=tinysrgb&w=1600",
  alt: "A barber working on the back of a Black male client's haircut in a barbershop.",
};

export const heroHighlights: HeroHighlight[] = [
  {
    title: "Near You",
    description:
      "Easy to locate around the Oju Odo Academy axis for fast walk-ins and repeat visits.",
    icon: MapPin,
  },
  {
    title: "All Day",
    description:
      "Built around student schedules, weekend resets, and after-work cuts that still land clean.",
    icon: Clock3,
  },
  {
    title: "Sanitized",
    description:
      "Clipper guards, hot-towel prep, and neat finishing tools keep the service premium end to end.",
    icon: ShieldCheck,
  },
];

export const freshCuts: ImageCard[] = [
  {
    label: "Low Fade",
    title: "Campus Clean",
    description: "Sharp low fade with a compact shape-up and everyday polish.",
    image:
      "https://images.pexels.com/photos/32351040/pexels-photo-32351040.jpeg?auto=compress&cs=tinysrgb&w=1200",
    alt: "Black male client with a clean fade and beard detail getting lined up in a barbershop.",
  },
  {
    label: "Twists",
    title: "Textured Top",
    description: "Tidy short twists with a dark, controlled silhouette at the edges.",
    image:
      "https://images.pexels.com/photos/7774021/pexels-photo-7774021.jpeg?auto=compress&cs=tinysrgb&w=1200",
    alt: "Portrait of a young Black man with short twists under pink and blue lighting.",
  },
  {
    label: "Dreads",
    title: "Retwist Energy",
    description: "Detailed loc maintenance with fresh sections and tighter roots.",
    image:
      "https://images.pexels.com/photos/7431650/pexels-photo-7431650.jpeg?auto=compress&cs=tinysrgb&w=1200",
    alt: "Portrait of a Black man with tied-up dreadlocks and a clean, styled finish.",
  },
  {
    label: "Beard Work",
    title: "Sculpted Frame",
    description: "Razor-finished cheek lines that lock the face shape into place.",
    image:
      "https://images.pexels.com/photos/7447151/pexels-photo-7447151.jpeg?auto=compress&cs=tinysrgb&w=1200",
    alt: "Close-up of a Black man receiving a sharp forehead and facial line-up with clippers.",
  },
  {
    label: "Cornrows",
    title: "Wave Pattern",
    description: "Braided structure and flow for clients who like clean pattern work.",
    image:
      "https://images.pexels.com/photos/29446508/pexels-photo-29446508.jpeg?auto=compress&cs=tinysrgb&w=1200",
    alt: "Back view portrait of a Black man with neat cornrows and a clean neck finish.",
  },
];

export const homeFeatureCards: ImageCard[] = [
  {
    label: "Master Barbers",
    title: "Blade Control",
    description:
      "From temple fades to beard corners, each finish is cut for contrast, symmetry, and strong first impressions.",
    image:
      "https://images.pexels.com/photos/35157692/pexels-photo-35157692.jpeg?auto=compress&cs=tinysrgb&w=1400",
    alt: "Black male client getting a haircut in a barbershop with focused clipper detail.",
  },
  {
    label: "Clean Tools",
    title: "Fresh Setup",
    description:
      "Sanitized clippers, fresh capes, and tight station discipline make the premium feel visible immediately.",
    image:
      "https://images.pexels.com/photos/7697280/pexels-photo-7697280.jpeg?auto=compress&cs=tinysrgb&w=1400",
    alt: "Close-up of a barber using scissors and comb on a Black male client.",
  },
  {
    label: "Student Rates",
    title: "Budget Sharp",
    description:
      "Built for the local student crowd who want a strong look without needing a long explanation or a long wait.",
    image:
      "https://images.pexels.com/photos/6311129/pexels-photo-6311129.jpeg?auto=compress&cs=tinysrgb&w=1400",
    alt: "Young Black man with short dreadlocks and jewelry posing in a simple modern portrait.",
  },
];

export const serviceBlocks: ServiceBlock[] = [
  {
    slug: "signature-fade",
    label: "Fade Culture",
    title: "Signature Fade",
    description:
      "Low, mid, and skin fades shaped for clean growth, sharp side profiles, and a stronger finish around the lineup. This is the anchor service for Mercy Venture's local reputation play.",
    price: "From N5,000",
    duration: "45 mins",
    bullets: [
      "Temple blend, neckline cleanup, and razor-defined edge-up",
      "Ideal for waves, Caesar tops, mini curls, and office-ready low cuts",
      "Styled to read sharp in daylight, photos, and night lighting",
    ],
    image:
      "https://images.pexels.com/photos/32351040/pexels-photo-32351040.jpeg?auto=compress&cs=tinysrgb&w=1600",
    alt: "Close-up of a Black man receiving a fresh fade and beard line-up in a barbershop.",
  },
  {
    slug: "beard-sculpting",
    label: "Beard Detail",
    title: "Beard Sculpting",
    description:
      "Structured cheek lines, clean under-chin definition, and beard shaping that frames the face instead of sitting heavy. Best paired with a fade or student combo.",
    price: "From N3,500",
    duration: "25 mins",
    bullets: [
      "Hot-towel prep followed by outline correction and beard balancing",
      "Works for goatees, boxed beards, jawline-heavy definitions, and fuller growth",
      "Clean finish designed for a stronger profile and a tighter front-facing look",
    ],
    image:
      "https://images.pexels.com/photos/7447151/pexels-photo-7447151.jpeg?auto=compress&cs=tinysrgb&w=1600",
    alt: "Close-up of a Black man receiving forehead and beard clipper detailing.",
  },
  {
    slug: "dreadlock-retwist",
    label: "Loc Care",
    title: "Dreadlock Retwist",
    description:
      "Retwists and cleanup for clients who want roots restored, sections tightened, and a neater visual flow without losing character or thickness.",
    price: "From N10,000",
    duration: "90 mins",
    bullets: [
      "Section refinement with cleaner root direction and neater parting",
      "Best for starter loc upkeep, medium loc maintenance, and fresh shape restoration",
      "Finished with edge detail so the entire silhouette looks controlled",
    ],
    image:
      "https://images.pexels.com/photos/7431650/pexels-photo-7431650.jpeg?auto=compress&cs=tinysrgb&w=1600",
    alt: "Portrait of a Black man with neatly styled tied-up dreadlocks.",
  },
  {
    slug: "kids-sharp-cut",
    label: "Kids Service",
    title: "Kids Sharp Cut",
    description:
      "Short, neat cuts for younger clients who need to look fresh for school, family events, and photos. The approach stays patient, clean, and detail-heavy.",
    price: "From N3,000",
    duration: "30 mins",
    bullets: [
      "Simple low cuts, mini fades, and clean edge work for school-ready looks",
      "Fast chair time to keep the experience smooth and low-stress",
      "Great for siblings and weekend family grooming runs",
    ],
    image:
      "https://images.pexels.com/photos/35157692/pexels-photo-35157692.jpeg?auto=compress&cs=tinysrgb&w=1600",
    alt: "Young Black male client getting a haircut at a barbershop.",
  },
  {
    slug: "student-combo",
    label: "High Conversion",
    title: "Student Combo",
    description:
      "A practical package for the Oju Odo corridor: fresh fade, beard lineup, and a polished finish in one move. Strong value, clean result, quick decision.",
    price: "From N6,500",
    duration: "55 mins",
    bullets: [
      "Fade plus beard detail in one streamlined visit",
      "Designed for students who want premium visuals without premium hesitation",
      "One of the best repeat-booking options for regular maintenance",
    ],
    image:
      "https://images.pexels.com/photos/7697393/pexels-photo-7697393.jpeg?auto=compress&cs=tinysrgb&w=1600",
    alt: "A barber using clippers on the back of a Black male client's haircut.",
  },
];

export const galleryImages: GalleryCard[] = [
  {
    title: "Sharp Fade",
    description: "Low fade plus beard frame with a premium monochrome finish.",
    image:
      "https://images.pexels.com/photos/32351040/pexels-photo-32351040.jpeg?auto=compress&cs=tinysrgb&w=1400",
    alt: "Black man with a precise fade and beard outline getting detailed grooming.",
    heightClass: "h-[26rem]",
  },
  {
    title: "Retwist Portrait",
    description: "Locs pulled clean with a high, polished profile and bright skin tone contrast.",
    image:
      "https://images.pexels.com/photos/7431650/pexels-photo-7431650.jpeg?auto=compress&cs=tinysrgb&w=1400",
    alt: "Portrait of a Black man with tied-up dreadlocks and clean grooming.",
    heightClass: "h-[34rem]",
  },
  {
    title: "Process Detail",
    description: "Scissor work and station discipline shown up close.",
    image:
      "https://images.pexels.com/photos/7697280/pexels-photo-7697280.jpeg?auto=compress&cs=tinysrgb&w=1400",
    alt: "Barber using scissors and a comb on a Black male client.",
    heightClass: "h-[22rem]",
  },
  {
    title: "Twist Lighting",
    description: "Editorial portrait energy for short twists and tighter texture.",
    image:
      "https://images.pexels.com/photos/7774021/pexels-photo-7774021.jpeg?auto=compress&cs=tinysrgb&w=1400",
    alt: "Close-up portrait of a young Black man with short twists under colored lights.",
    heightClass: "h-[31rem]",
  },
  {
    title: "Clean Backline",
    description: "Taper detail at the nape, ready for repeat maintenance clients.",
    image:
      "https://images.pexels.com/photos/7697393/pexels-photo-7697393.jpeg?auto=compress&cs=tinysrgb&w=1400",
    alt: "Back view of a Black male haircut receiving clipper detailing.",
    heightClass: "h-[24rem]",
  },
  {
    title: "Street Dreads",
    description: "Modern dread styling with a soft bokeh background and trimmed beard.",
    image:
      "https://images.pexels.com/photos/7061979/pexels-photo-7061979.jpeg?auto=compress&cs=tinysrgb&w=1400",
    alt: "Black man with tied dreadlocks and beard in a denim jacket portrait.",
    heightClass: "h-[29rem]",
  },
  {
    title: "Line-Up Focus",
    description: "Forehead precision and shape-up work for tighter definition.",
    image:
      "https://images.pexels.com/photos/7447151/pexels-photo-7447151.jpeg?auto=compress&cs=tinysrgb&w=1400",
    alt: "Black male client getting a close-up clipper lineup on the forehead.",
    heightClass: "h-[30rem]",
  },
  {
    title: "Studio Presence",
    description: "Dark-background portrait for sharp low cuts and confident beard presence.",
    image:
      "https://images.pexels.com/photos/19705630/pexels-photo-19705630.png?auto=compress&cs=tinysrgb&w=1400",
    alt: "Stylish Black man with a clean haircut posing in a studio against a dark background.",
    heightClass: "h-[34rem]",
  },
  {
    title: "Cornrow Finish",
    description: "Pattern work that adds texture variety to the lookbook.",
    image:
      "https://images.pexels.com/photos/29446508/pexels-photo-29446508.jpeg?auto=compress&cs=tinysrgb&w=1400",
    alt: "Back view portrait of a Black man with neat cornrows.",
    heightClass: "h-[24rem]",
  },
  {
    title: "Short Dreads",
    description: "Soft gray background portrait with polished loc structure and skin detail.",
    image:
      "https://images.pexels.com/photos/6311129/pexels-photo-6311129.jpeg?auto=compress&cs=tinysrgb&w=1400",
    alt: "Young Black man with short dreadlocks in a gray shirt portrait.",
    heightClass: "h-[28rem]",
  },
  {
    title: "Night Profile",
    description: "A modern street portrait that keeps the mood cinematic and masculine.",
    image:
      "https://images.pexels.com/photos/7061964/pexels-photo-7061964.jpeg?auto=compress&cs=tinysrgb&w=1400",
    alt: "Low-angle portrait of a Black man with short twists and beard under neon lights.",
    heightClass: "h-[31rem]",
  },
  {
    title: "Beard Close-Up",
    description: "Facial hair texture and jawline detail presented with clean studio simplicity.",
    image:
      "https://images.pexels.com/photos/10143563/pexels-photo-10143563.jpeg?auto=compress&cs=tinysrgb&w=1400",
    alt: "Close-up studio portrait of a Black man showing beard and jawline detail.",
    heightClass: "h-[26rem]",
  },
];
