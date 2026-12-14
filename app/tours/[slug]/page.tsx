import CurrencyPrice from "@/app/components/CurrencyPrice";
import BookingPolicyNotice from "@/app/components/BookingPolicyNotice";
import type { Metadata } from "next";
import { getLocalizedSeo, getOpenGraphLocale } from "@/lib/localeMetadata";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { tours, type TourCategory } from "@/data/tours";
import { createSupabaseAdminClient } from "@/lib/supabaseAdmin";

import TourGallery from "@/app/components/TourGallery";
import ReviewForm from "@/app/components/ReviewForm";
import ReviewsList from "@/app/components/ReviewsList";
import HomeText from "@/app/components/HomeText";
import TourText from "@/app/components/TourText";
import { germanTourCopy } from "@/lib/germanTourCopy";
import { frenchTourCopy } from "@/lib/frenchTourCopy";
import { romanianTourCopy } from "@/lib/romanianTourCopy";
import { russianTourCopy } from "@/lib/russianTourCopy";
import { italianTourCopy } from "@/lib/italianTourCopy";
import { polishTourCopy } from "@/lib/polishTourCopy";

const toMetaDescription = (value: string) => {
  const normalized = value.replace(/\s+/g, " ").trim();
  if (normalized.length <= 160) return normalized;
  const shortened = normalized.slice(0, 157);
  const lastSpace = shortened.lastIndexOf(" ");
  return `${shortened.slice(0, lastSpace > 120 ? lastSpace : 157).trimEnd()}…`;
};

type Props = {
  params: Promise<{
    slug: string;
  }>;
  searchParams: Promise<{
    fromCategory?: string;
  }>;
};

/* =========================================================
   SEO METADATA
========================================================= */

export async function generateMetadata({
  params,
}: Props): Promise<Metadata> {
  const { slug } = await params;
  const seo = await getLocalizedSeo(`/tours/${slug}`);
  const alternates = seo.alternates;
  const localizeTour = (field: "name" | "description", value: string) => seo.locale === "pl" ? polishTourCopy(slug, field, value) : seo.locale === "it" ? italianTourCopy(slug, field, value) : seo.locale === "de" ? germanTourCopy(slug, field, value) : seo.locale === "fr" ? frenchTourCopy(slug, field, value) : seo.locale === "ro" ? romanianTourCopy(slug, field, value) : seo.locale === "ru" ? russianTourCopy(slug, field, value) : value;

  const tour = Object.values(tours).find(
    (item) => item.slug === slug
  );

  const adminClient = createSupabaseAdminClient();
  if (!tour) {
    const { data: custom } = adminClient
      ? await adminClient.from("tour_catalog_overrides").select("slug,category,name,description,image,price,child_price,infant_price,available,pricing_options").eq("slug", slug).maybeSingle()
      : { data: null };
    if (!custom?.category) {
      return { title: "Tour Not Found", description: "The requested tour could not be found.", robots: { index: false, follow: false } };
    }
    const rawTitle = custom.name || slug;
    const rawDescription = custom.description || `Book ${rawTitle} in Hurghada, Egypt with Via Blue.`;
    const localizedCustomName = localizeTour("name", rawTitle);
    const customTitle = seo.locale === "pl" ? `${localizedCustomName} w Hurghadzie, Egipt | Via Blue` : seo.locale === "it" ? `${localizedCustomName} a Hurghada, Egitto | Via Blue` : seo.locale === "de" ? `${localizedCustomName} in Hurghada, Ägypten | Via Blue` : seo.locale === "fr" ? `${localizedCustomName} à Hurghada, Égypte | Via Blue` : seo.locale === "ro" ? `${localizedCustomName} în Hurghada, Egipt | Via Blue` : seo.locale === "ru" ? `${localizedCustomName} в Хургаде, Египет | Via Blue` : `${localizedCustomName} in Hurghada, Egypt | Via Blue`;
    const customDescription = toMetaDescription(localizeTour("description", rawDescription));
    return {
      title: customTitle,
      description: customDescription,
      alternates,
      openGraph: { title: `${customTitle}`, description: customDescription, url: alternates.canonical, siteName: "Via Blue", type: "website", locale: getOpenGraphLocale(seo.locale), images: [{ url: custom.image || "/images/via-blue-hero.webp", alt: customTitle }] },
    };
  }


  const { data: contentOverride } = adminClient
    ? await adminClient
        .from("tour_catalog_overrides")
        .select("name,description,image")
        .eq("slug", slug)
        .maybeSingle()
    : { data: null };

  const rawTitle = contentOverride?.name || tour.name;
  const rawDescription = contentOverride?.description || tour.description || `Book ${rawTitle} in Hurghada, Egypt with Via Blue.`;
  const localizedName = localizeTour("name", rawTitle);
  const isLuxorExperience = tour.destination === "luxor";
  const title =
    seo.locale === "it"
      ? `${localizedName} a ${isLuxorExperience ? "Luxor" : "Hurghada"}, Egitto | Via Blue`
      : seo.locale === "de"
      ? `${localizedName} in ${isLuxorExperience ? "Luxor" : "Hurghada"}, Ägypten | Via Blue`
      : seo.locale === "fr"
        ? `${localizedName} à ${isLuxorExperience ? "Louxor" : "Hurghada"}, Égypte | Via Blue`
        : seo.locale === "ro"
          ? `${localizedName} în ${isLuxorExperience ? "Luxor" : "Hurghada"}, Egipt | Via Blue`
          : seo.locale === "ru"
            ? `${localizedName} в ${isLuxorExperience ? "Луксоре" : "Хургаде"}, Египет | Via Blue`
            : seo.locale === "pl"
              ? `${localizedName} w ${isLuxorExperience ? "Luksorze" : "Hurghadzie"}, Egipt | Via Blue`
              : isLuxorExperience
              ? `${localizedName} in Luxor, Egypt | Via Blue`
              : `${tour.seo.title || `${localizedName} in Hurghada, Egypt`}${tour.seo.title?.includes("Via Blue") ? "" : " | Via Blue"}`;
  const sourceDescription =
    seo.locale === "en" && !contentOverride?.description
      ? tour.seo.description || rawDescription
      : rawDescription;
  const description = toMetaDescription(localizeTour("description", sourceDescription));

  return {
    title,
    description,

    keywords: [
      title,
      ...(seo.locale === "en" ? tour.seo.keywords : []),
      `${title} Hurghada`,
      ...(seo.locale === "de"
        ? ["Ausflüge in Hurghada", "Touren in Hurghada", "Rotes Meer Ausflüge", "Ägypten Touren"]
        : seo.locale === "fr"
          ? ["excursions à Hurghada", "activités à Hurghada", "sorties en mer Rouge", "circuits en Égypte"]
          : seo.locale === "ro"
            ? ["excursii în Hurghada", "tururi în Hurghada", "Marea Roșie", "excursii în Egipt"]
            : seo.locale === "ru"
              ? ["экскурсии в Хургаде", "туры в Хургаде", "Красное море", "экскурсии по Египту"]
              : seo.locale === "pl"
                ? ["wycieczki w Hurghadzie", "atrakcje Hurghady", "Morze Czerwone", "wycieczki po Egipcie"]
                : ["Hurghada tours", "Hurghada excursions", "Hurghada activities", "Red Sea tours", "Egypt tours"]),
      "Via Blue",
    ],

    alternates,

    openGraph: {
      title: `${title}`,
      description,
      url: alternates.canonical,
      siteName: "Via Blue",
      type: "website",
      locale: getOpenGraphLocale(seo.locale),
      images: [
        {
          url: contentOverride?.image || tour.image,
          alt: title,
        },
      ],
    },

    twitter: {
      card: "summary_large_image",
      title: `${title}`,
      description,
      images: [contentOverride?.image || tour.image],
    },
  };
};

/* =========================================================
   ICONS
========================================================= */

function UsersIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      className={className}
      aria-hidden="true"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M16 21v-2a4 4 0 00-4-4H7a4 4 0 00-4 4v2"
      />
      <circle cx="9.5" cy="7" r="4" />
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M17 3.2a4 4 0 010 7.6M21 21v-2a4 4 0 00-3-3.87"
      />
    </svg>
  );
}

function TagIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      className={className}
      aria-hidden="true"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M20.59 13.41L11 3.82V3H4v7h.82l9.59 9.59a2 2 0 002.83 0l3.35-3.35a2 2 0 000-2.83z"
      />
      <circle
        cx="7.5"
        cy="7.5"
        r="1"
        fill="currentColor"
        stroke="none"
      />
    </svg>
  );
}

function MapPinIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      className={className}
      aria-hidden="true"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1116 0z"
      />
      <circle cx="12" cy="10" r="2.5" />
    </svg>
  );
}

function ClockIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      className={className}
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9" />
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M12 7v5l3 2"
      />
    </svg>
  );
}

function CalendarIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      className={className}
      aria-hidden="true"
    >
      <rect x="3" y="4.5" width="18" height="16" rx="2" />
      <path
        strokeLinecap="round"
        d="M7 2.5v4M17 2.5v4M3 9h18"
      />
    </svg>
  );
}

function CarIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      className={className}
      aria-hidden="true"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M5 17h14M6 17v2M18 17v2M4 14l1.5-5A2 2 0 017.43 7h9.14a2 2 0 011.93 2L20 14v3H4v-3z"
      />
      <circle cx="7.5" cy="14.5" r="1" fill="currentColor" />
      <circle cx="16.5" cy="14.5" r="1" fill="currentColor" />
    </svg>
  );
}

function BoatIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      className={className}
      aria-hidden="true"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M4 15h16l-2 4H6l-2-4zM8 15V6h7l2 9M8 10h8"
      />
      <path
        strokeLinecap="round"
        d="M3 21c1.5 0 1.5-1 3-1s1.5 1 3 1 1.5-1 3-1 1.5 1 3 1 1.5-1 3-1 1.5 1 3 1"
      />
    </svg>
  );
}

function IslandIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      className={className}
      aria-hidden="true"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M3 19h18M5 19c1.5-3 3.5-5 7-5s5.5 2 7 5M12 14V6"
      />
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M12 6c2 0 3.5 1 4.5 2.5M12 9c-1.5 0-2.5.7-3.5 1.7"
      />
    </svg>
  );
}

/* =========================================================
   NEW PROFESSIONAL TOUR ICONS
========================================================= */

/* Safari / Desert */
function SafariIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      className={className}
      aria-hidden="true"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M4 19h16"
      />
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M6 19c1.5-3.2 3.5-5 6-5s4.5 1.8 6 5"
      />
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M12 14V5"
      />
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M12 5c2.2 0 4 1.1 5 3"
      />
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M12 8c-1.8 0-3.2.7-4.2 2"
      />
    </svg>
  );
}

/* Quad Bike */
function QuadBikeIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      className={className}
      aria-hidden="true"
    >
      <circle cx="6" cy="17" r="2.5" />
      <circle cx="18" cy="17" r="2.5" />
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M8.5 17h6l2-5h-5l-2.5 5z"
      />
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M11 12l-2-4h3l2 4M14 12l2-3h2"
      />
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M7 12h4"
      />
    </svg>
  );
}

/* Snorkeling */
function SnorkelIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      className={className}
      aria-hidden="true"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M4 10c2.5-3 6.5-3 9 0"
      />
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M13 10c0 4 1.5 6 4 6 2.2 0 3-1.5 3-3"
      />
      <circle cx="8" cy="9" r="3" />
      <path
        strokeLinecap="round"
        d="M5.5 9H10.5"
      />
      <path
        strokeLinecap="round"
        d="M3 18c2-1 3.5-1 5.5 0s3.5 1 5.5 0 3.5-1 5.5 0"
      />
    </svg>
  );
}

/* Diving */
function DivingIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      className={className}
      aria-hidden="true"
    >
      <circle cx="8" cy="7" r="2.2" />
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M10 9l4 3 4-1"
      />
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M14 12l-3 4-3-1"
      />
      <path
        strokeLinecap="round"
        d="M15 16l3 2"
      />
      <path
        strokeLinecap="round"
        d="M4 19c2-1 3.5-1 5.5 0s3.5 1 5.5 0 3.5-1 5.5 0"
      />
    </svg>
  );
}

/* Dolphin */
function DolphinIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      className={className}
      aria-hidden="true"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M4 15c3-1 5-3 6-6 1 2 2.5 3 5 3 2.5 0 4.5-1.5 5-4-2 1-3.5 1-5 .5"
      />
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M10 9c-.5-2 .5-4 2.5-5 0 2.5 1.5 4 3.5 4"
      />
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M8 14l-2 3M16 13l2 3"
      />
      <path
        strokeLinecap="round"
        d="M3 19c2-1 3.5-1 5.5 0s3.5-1 5.5 0 3.5-1 5.5 0"
      />
    </svg>
  );
}

/* Food */
function FoodIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      className={className}
      aria-hidden="true"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M7 3v8M4 3v5a3 3 0 006 0V3M7 11v10M16 3v18M16 3c2 1.2 3 3.5 3 6v3h-3"
      />
    </svg>
  );
}

/* Jetski / Water Activity */
function JetskiIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      className={className}
      aria-hidden="true"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M4 16h16l-3 3H7l-3-3z"
      />
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M9 16l2-7h4l3 7"
      />
      <path
        strokeLinecap="round"
        d="M12 9l-1-3h3l2 3"
      />
      <path
        strokeLinecap="round"
        d="M3 21c1.5-1 3-1 4.5 0s3 1 4.5 0 3-1 4.5 0 3-1 4.5 0"
      />
    </svg>
  );
}

function SparklesIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      className={className}
      aria-hidden="true"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M12 3l1.2 4.8L18 9l-4.8 1.2L12 15l-1.2-4.8L6 9l4.8-1.2L12 3z"
      />
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M19 15l.6 2.4L22 18l-2.4.6L19 21l-.6-2.4L16 18l2.4-.6L19 15z"
      />
    </svg>
  );
}

function CheckIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      className={className}
      aria-hidden="true"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M5 12.5l4 4L19 7"
      />
    </svg>
  );
}

function XIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      className={className}
      aria-hidden="true"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M6 6l12 12M18 6L6 18"
      />
    </svg>
  );
}

function ArrowLeftIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      className={className}
      aria-hidden="true"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M19 12H5M11 6l-6 6 6 6"
      />
    </svg>
  );
}

function ArrowRightIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      className={className}
      aria-hidden="true"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M5 12h14M13 6l6 6-6 6"
      />
    </svg>
  );
}

/* =========================================================
   SMART HIGHLIGHT ICON
   Icons are selected from the actual highlight text,
   not from array position.
========================================================= */

function HighlightIcon({
  text,
  className,
}: {
  text: string;
  className?: string;
}) {
  const value = text.toLowerCase();

  /* Safari / Desert / Quad */
  if (
    value.includes("safari") ||
    value.includes("desert") ||
    value.includes("bedouin") ||
    value.includes("quad") ||
    value.includes("buggy") ||
    value.includes("camel") ||
    value.includes("jeep") ||
    value.includes("4x4")
  ) {
    if (
      value.includes("quad") ||
      value.includes("buggy")
    ) {
      return <QuadBikeIcon className={className} />;
    }

    return <SafariIcon className={className} />;
  }

  /* Dolphin */
  if (
    value.includes("dolphin") ||
    value.includes("dolphins")
  ) {
    return <DolphinIcon className={className} />;
  }

  /* Diving */
  if (
    value.includes("diving") ||
    value.includes("scuba") ||
    value.includes("dive")
  ) {
    return <DivingIcon className={className} />;
  }

  /* Snorkeling */
  if (
    value.includes("snorkel") ||
    value.includes("snorkeling")
  ) {
    return <SnorkelIcon className={className} />;
  }

  /* Food */
  if (
    value.includes("food") ||
    value.includes("lunch") ||
    value.includes("dinner") ||
    value.includes("meal") ||
    value.includes("buffet") ||
    value.includes("restaurant") ||
    value.includes("drink") ||
    value.includes("beverage")
  ) {
    return <FoodIcon className={className} />;
  }

  /* Boat */
  if (
    value.includes("boat") ||
    value.includes("yacht") ||
    value.includes("cruise") ||
    value.includes("sailing") ||
    value.includes("marine") ||
    value.includes("sea trip")
  ) {
    return <BoatIcon className={className} />;
  }

  /* Island */
  if (
    value.includes("island") ||
    value.includes("beach") ||
    value.includes("lagoon") ||
    value.includes("paradise") ||
    value.includes("mahmya") ||
    value.includes("orange bay")
  ) {
    return <IslandIcon className={className} />;
  }

  /* Water activities */
  if (
    value.includes("jetski") ||
    value.includes("jet ski") ||
    value.includes("parasailing") ||
    value.includes("banana") ||
    value.includes("water sport") ||
    value.includes("watersport") ||
    value.includes("speedboat")
  ) {
    return <JetskiIcon className={className} />;
  }

  /* Transfer / Transport */
  if (
    value.includes("transfer") ||
    value.includes("pickup") ||
    value.includes("transport") ||
    value.includes("vehicle")
  ) {
    return <CarIcon className={className} />;
  }

  /* Generic experience */
  return <SparklesIcon className={className} />;
}

/* =========================================================
   PAGE
========================================================= */

export default async function TourDetailsPage({
  params,
  searchParams,
}: Props) {
  const { slug } = await params;
  const seo = await getLocalizedSeo(`/tours/${slug}`);
  const localizedHref = (path: string) => seo.locale === "en" ? path : `/${seo.locale}${path === "/" ? "" : path}`;
  const { fromCategory } = await searchParams;

  const baseTour = Object.values(tours).find((item) => item.slug === slug);
  const adminClient = createSupabaseAdminClient();
  const { data: pricingOverride } = adminClient
    ? await adminClient.from("tour_catalog_overrides").select("slug,category,name,description,image,price,child_price,infant_price,available,pricing_options").eq("slug", slug).maybeSingle()
    : { data: null };

  // Supabase's generated row types may not yet include the JSONB pricing_options column.
  const savedPricingOptions = (pricingOverride as unknown as {
    pricing_options?: {
      vehicleOptions?: NonNullable<(typeof tours)[keyof typeof tours]["vehicleOptions"]>;
      cairoOptions?: NonNullable<(typeof tours)[keyof typeof tours]["cairoOptions"]>;
      gallery?: string[];
    };
  } | null)?.pricing_options;

  if (!baseTour && !pricingOverride?.category) notFound();
  const customTour = !baseTour && pricingOverride ? {
    slug,
    name: pricingOverride.name || slug,
    destination: "hurghada" as const,
    category: (pricingOverride.category || "islands-boat-trips") as TourCategory,
    image: pricingOverride.image || "/images/via-blue-hero.webp",
    gallery: Array.isArray(savedPricingOptions?.gallery) ? savedPricingOptions.gallery as string[] : [pricingOverride.image || "/images/via-blue-hero.webp"],
    description: pricingOverride.description || "",
    overview: pricingOverride.description || "",
    duration: "To be confirmed",
    pickup: "Hotel pickup",
    schedule: "To be confirmed",
    program: [],
    highlights: [],
    included: [],
    excluded: [],
    notes: [],
    price: Number(pricingOverride.price),
    childPrice: Number(pricingOverride.child_price),
    infantPrice: Number(pricingOverride.infant_price),
    badge: "New Experience",
    available: pricingOverride.available,
    type: pricingOverride.category || "Tour",
    seo: { title: pricingOverride.name || slug, description: pricingOverride.description || "", keywords: [] },
  } : null;
  const tour = baseTour
    ? {
        ...baseTour,
        ...(pricingOverride?.name ? { name: pricingOverride.name } : {}),
        ...(pricingOverride?.description ? { description: pricingOverride.description, overview: pricingOverride.description } : {}),
        ...(pricingOverride?.image ? { image: pricingOverride.image } : {}),
        ...(Array.isArray(savedPricingOptions?.gallery) ? { gallery: savedPricingOptions.gallery as string[] } : pricingOverride?.image ? { gallery: [pricingOverride.image, ...baseTour.gallery.slice(1)] } : {}),
        ...(pricingOverride ? { price: Number(pricingOverride.price), childPrice: Number(pricingOverride.child_price), infantPrice: Number(pricingOverride.infant_price), available: pricingOverride.available } : {}),
        ...(savedPricingOptions?.vehicleOptions ? { vehicleOptions: savedPricingOptions.vehicleOptions, price: savedPricingOptions.vehicleOptions.bus.adultPrice, childPrice: savedPricingOptions.vehicleOptions.bus.childPrice, infantPrice: savedPricingOptions.vehicleOptions.bus.infantPrice } : {}),
        ...(savedPricingOptions?.cairoOptions ? { cairoOptions: savedPricingOptions.cairoOptions, price: savedPricingOptions.cairoOptions.oldMuseum.bus.adultPrice, childPrice: savedPricingOptions.cairoOptions.oldMuseum.bus.childPrice, infantPrice: savedPricingOptions.cairoOptions.oldMuseum.bus.infantPrice } : {}),
      }
    : customTour;

  if (!tour) {
    notFound();
  }

  const backToTours = localizedHref(fromCategory
    ? `/tours?category=${encodeURIComponent(fromCategory)}`
    : "/tours");
  const relatedTours = Object.values(tours)
    .filter((item) => item.slug !== tour.slug && item.category === tour.category && item.available)
    .slice(0, 3);

  /* =========================================================
     LIVE REVIEWS
  ========================================================= */

  /* =========================================================
     STRUCTURED DATA / JSON-LD
  ========================================================= */

  const tourImage = tour.image.startsWith("http")
    ? tour.image
    : `https://www.viabluetours.com${tour.image}`;

  const localizedTourName = seo.locale === "de" ? germanTourCopy(tour.slug, "name", tour.name) : seo.locale === "fr" ? frenchTourCopy(tour.slug, "name", tour.name) : seo.locale === "ro" ? romanianTourCopy(tour.slug, "name", tour.name) : seo.locale === "ru" ? russianTourCopy(tour.slug, "name", tour.name) : tour.name;
  const localizedTourDescription = seo.locale === "de" ? germanTourCopy(tour.slug, "description", tour.description) : seo.locale === "fr" ? frenchTourCopy(tour.slug, "description", tour.description) : seo.locale === "ro" ? romanianTourCopy(tour.slug, "description", tour.description) : seo.locale === "ru" ? russianTourCopy(tour.slug, "description", tour.description) : tour.description;

  const tourSchema = {
    "@context": "https://schema.org",
    "@type": "TouristTrip",

    name: localizedTourName,

    description: localizedTourDescription,

    image: [tourImage],

    url: `https://www.viabluetours.com${localizedHref(`/tours/${slug}`)}`,

    provider: {
      "@type": "Organization",
      name: "Via Blue",
      url: "https://www.viabluetours.com",
    },

    touristType: "Tourists",

    ...(tour.price > 0
      ? {
          offers: {
            "@type": "Offer",
            url: `https://www.viabluetours.com${localizedHref(`/tours/${slug}`)}`,
            priceCurrency: "EUR",
            price: tour.price,
            availability: tour.available
              ? "https://schema.org/InStock"
              : "https://schema.org/PreOrder",
            seller: {
              "@type": "Organization",
              name: "Via Blue",
            },
          },
        }
      : {}),
  };

  return (
    <main className="min-h-screen bg-slate-50">


      {/* =====================================================
          STRUCTURED DATA
      ===================================================== */}

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(tourSchema).replace(/</g, "\\u003c"),
        }}
      />

      {/* =====================================================
          HERO
      ===================================================== */}

      <section className="relative h-[560px] overflow-hidden bg-blue-950">
        {tour.available === false && <div role="status" className="absolute left-4 right-4 top-4 z-30 mx-auto max-w-3xl rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-center text-sm font-bold text-red-800 shadow-xl sm:left-6 sm:right-6"><HomeText en="This tour is currently unavailable. Booking is temporarily disabled." de="Diese Tour ist derzeit nicht verfügbar. Buchungen sind vorübergehend deaktiviert." /></div>}

        {/* Image alt must remain a plain string; TourText is for visible copy. */}
        <Image
          src={tour.image}
          alt={tour.name}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-blue-950/95 via-blue-950/65 to-blue-950/25" />

        <div className="absolute inset-0 bg-gradient-to-t from-blue-950/90 via-blue-950/20 to-transparent" />

        <div className="absolute -left-32 -top-32 h-[420px] w-[420px] rounded-full bg-blue-600/20 blur-3xl" />

        <div className="absolute -bottom-40 -right-32 h-[460px] w-[460px] rounded-full bg-orange-500/10 blur-3xl" />

        <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-orange-400/60 to-transparent" />

        <div className="relative z-10 flex h-full items-center justify-center px-6 text-center text-white">

          <div className="max-w-5xl">

            <div className="mx-auto mb-6 inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.08] px-5 py-2.5 shadow-xl shadow-blue-950/20 backdrop-blur-xl">

              <span className="h-1.5 w-1.5 rounded-full bg-orange-400 shadow-[0_0_12px_rgba(251,146,60,0.8)]" />

              <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-orange-300 sm:text-xs">
                <HomeText en="Hurghada Excursion" de="Ausflug in Hurghada" />
              </p>

              <span className="h-1.5 w-1.5 rounded-full bg-orange-400 shadow-[0_0_12px_rgba(251,146,60,0.8)]" />

            </div>

            <h1 className="text-5xl font-extrabold leading-[1.05] tracking-tight drop-shadow-2xl md:text-7xl">
              <TourText slug={tour.slug} value={tour.name} field="name" />
            </h1>

            <div className="mx-auto mt-6 h-px w-16 bg-orange-400/80" />

            <p className="mx-auto mt-7 max-w-3xl text-base leading-8 text-blue-50/95 sm:text-lg md:text-xl">
              <TourText slug={tour.slug} value={tour.description} field="description" />
            </p>

            <div className="mt-8 flex flex-wrap justify-center gap-3">

              <div className="rounded-full bg-orange-500 px-5 py-2.5 font-bold shadow-lg shadow-orange-950/20">
                <TourText slug={tour.slug} value={tour.type} />
              </div>

            </div>

          </div>

        </div>

        <div className="absolute bottom-0 left-0 right-0 z-10">

          <div className="mx-auto max-w-7xl px-6 pb-7">

            <div className="inline-flex items-center gap-3 rounded-full border border-white/10 bg-blue-950/35 px-4 py-2 text-xs font-semibold text-white/80 backdrop-blur-md">

              <span className="h-2 w-2 rounded-full bg-orange-400" />

              Hurghada · Red Sea · Egypt

            </div>

          </div>

        </div>

      </section>

      {/* =====================================================
          CONTENT
      ===================================================== */}

      <section className="mx-auto max-w-7xl px-6 py-16 md:py-20">

        <div className="grid gap-12 lg:grid-cols-[1fr_380px]">

          {/* =================================================
              MAIN CONTENT
          ================================================= */}

          <div className="min-w-0">

            <BookingPolicyNotice />

            {/* OVERVIEW */}

            <section className="rounded-[28px] border border-slate-200/80 bg-white p-7 shadow-[0_10px_35px_rgba(15,23,42,0.05)] md:p-9">

              <div className="flex items-center gap-3">

                <span className="h-px w-10 bg-orange-500" />

                <p className="text-xs font-bold uppercase tracking-[0.25em] text-orange-500">
                  <HomeText en="About The Experience" de="Über dieses Erlebnis" />
                </p>

              </div>

              <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-blue-950 md:text-4xl">
                <HomeText en="Tour Overview" de="Tourübersicht" />
              </h2>

              <p className="mt-5 text-lg leading-8 text-gray-600">
                <TourText slug={tour.slug} value={tour.overview} field="description" />
              </p>

            </section>

            {/* QUICK DETAILS */}

            <section className="mt-10">

              <div className="grid gap-4 sm:grid-cols-2">

                {/* Duration */}

                <div className="group rounded-[24px] border border-slate-200/80 bg-white p-5 shadow-[0_8px_28px_rgba(15,23,42,0.05)] transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-[0_18px_40px_rgba(15,23,42,0.1)]">

                  <div className="flex items-start gap-4">

                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-blue-50 text-blue-700 transition group-hover:bg-blue-950 group-hover:text-white">

                      <ClockIcon className="h-5 w-5" />

                    </div>

                    <div>

                      <p className="text-xs font-bold uppercase tracking-wider text-gray-500">
                        <HomeText en="Duration" de="Dauer" />
                      </p>

                      <p className="mt-1 font-bold text-blue-950">
                        <TourText slug={tour.slug} value={tour.duration} />
                      </p>

                    </div>

                  </div>

                </div>

                {/* Pickup */}

                <div className="group rounded-[24px] border border-slate-200/80 bg-white p-5 shadow-[0_8px_28px_rgba(15,23,42,0.05)] transition-all duration-300 hover:-translate-y-1 hover:border-orange-200 hover:shadow-[0_18px_40px_rgba(15,23,42,0.1)]">

                  <div className="flex items-start gap-4">

                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-orange-50 text-orange-600 transition group-hover:bg-orange-500 group-hover:text-white">

                      <CarIcon className="h-5 w-5" />

                    </div>

                    <div>

                      <p className="text-xs font-bold uppercase tracking-wider text-gray-500">
                        <HomeText en="Pickup" de="Abholung" />
                      </p>

                      <p className="mt-1 font-bold text-blue-950">
                        <TourText slug={tour.slug} value={tour.pickup} />
                      </p>

                    </div>

                  </div>

                </div>

                {/* Schedule */}

                <div className="group rounded-[24px] border border-slate-200/80 bg-white p-5 shadow-[0_8px_28px_rgba(15,23,42,0.05)] transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-[0_18px_40px_rgba(15,23,42,0.1)] sm:col-span-2">

                  <div className="flex items-start gap-4">

                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-blue-50 text-blue-700 transition group-hover:bg-blue-950 group-hover:text-white">

                      <CalendarIcon className="h-5 w-5" />

                    </div>

                    <div>

                      <p className="text-xs font-bold uppercase tracking-wider text-gray-500">
                        <HomeText en="Schedule" de="Zeitplan" />
                      </p>

                      <p className="mt-1 font-bold text-blue-950">
                        <TourText slug={tour.slug} value={tour.schedule} />
                      </p>

                    </div>

                  </div>

                </div>

              </div>

            </section>

            {/* GALLERY */}

            {"gallery" in tour &&
              Array.isArray(tour.gallery) &&
              tour.gallery.length > 0 && (
                <div className="mt-14 overflow-hidden rounded-[28px] border border-slate-200/80 bg-white p-2 shadow-[0_12px_40px_rgba(15,23,42,0.07)]">

                  <TourGallery
                    images={tour.gallery}
                    heroImage={tour.image}
                    tourName={tour.name}
                  />

                </div>
              )}

            {/* TOUR PROGRAM */}

            <section className="mt-16">

              <div className="flex items-center gap-3">

                <span className="h-px w-10 bg-orange-500" />

                <p className="text-xs font-bold uppercase tracking-[0.25em] text-orange-500">
                  <HomeText en="Your Day" de="Ihr Ausflugstag" />
                </p>

              </div>

              <h2 className="mt-4 text-3xl font-extrabold text-blue-950 md:text-4xl">
                <HomeText en="Tour Program" de="Ablauf der Tour" />
              </h2>

              <div className="mt-7 space-y-4">

                {tour.program.map((item, index) => (

                  <div
                    key={`${item}-${index}`}
                    className="group flex gap-5 rounded-[24px] border border-slate-200/80 bg-white p-5 shadow-[0_8px_28px_rgba(15,23,42,0.05)] transition-all duration-300 hover:-translate-y-1 hover:border-orange-200 hover:shadow-[0_18px_40px_rgba(15,23,42,0.1)]"
                  >

                    <div className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-orange-500 text-sm font-bold text-white shadow-lg shadow-orange-200">

                      {String(index + 1).padStart(2, "0")}

                    </div>

                    <p className="pt-1 leading-7 text-gray-700">

                      <TourText slug={tour.slug} value={item} />

                    </p>

                  </div>

                ))}

              </div>

            </section>

            {/* INCLUDED */}

            <section className="mt-16">

              <div className="flex items-center gap-3">

                <span className="h-px w-10 bg-orange-500" />

                <p className="text-xs font-bold uppercase tracking-[0.25em] text-orange-500">
                  <HomeText en="Included" de="Inklusive" />
                </p>

              </div>

              <h2 className="mt-4 text-3xl font-extrabold text-blue-950 md:text-4xl">
                <HomeText en="What&apos;s Included" de="Was ist inklusive?" />
              </h2>

              <div className="mt-7 grid gap-3 sm:grid-cols-2">

                {tour.included.map((item, index) => (

                  <div
                    key={`${item}-${index}`}
                    className="flex items-start gap-3 rounded-[22px] border border-green-100 bg-white p-4 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md"
                  >

                    <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-green-500 text-white shadow-sm">

                      <CheckIcon className="h-4 w-4" />

                    </div>

                    <p className="text-sm font-semibold leading-6 text-gray-700">

                      <TourText slug={tour.slug} value={item} />

                    </p>

                  </div>

                ))}

              </div>

            </section>

            {/* NOT INCLUDED */}

            <section className="mt-16">

              <div className="flex items-center gap-3">

                <span className="h-px w-10 bg-orange-500" />

                <p className="text-xs font-bold uppercase tracking-[0.25em] text-orange-500">
                  <HomeText en="Please Note" de="Bitte beachten" />
                </p>

              </div>

              <h2 className="mt-4 text-3xl font-extrabold text-blue-950 md:text-4xl">
                <HomeText en="What&apos;s Not Included" de="Nicht inklusive" />
              </h2>

              <div className="mt-7 grid gap-3 sm:grid-cols-2">

                {tour.excluded.map((item, index) => (

                  <div
                    key={`${item}-${index}`}
                    className="flex items-start gap-3 rounded-[22px] border border-red-100 bg-white p-4 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md"
                  >

                    <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-red-500 text-white shadow-sm">

                      <XIcon className="h-4 w-4" />

                    </div>

                    <p className="text-sm font-semibold leading-6 text-gray-700">

                      <TourText slug={tour.slug} value={item} />

                    </p>

                  </div>

                ))}

              </div>

            </section>

            {/* HIGHLIGHTS */}

            <section className="mt-16">

              <div className="flex items-center gap-3">

                <span className="h-px w-10 bg-orange-500" />

                <p className="text-xs font-bold uppercase tracking-[0.25em] text-orange-500">
                  <HomeText en="Highlights" de="Höhepunkte" />
                </p>

              </div>

              <h2 className="mt-4 text-3xl font-extrabold text-blue-950 md:text-4xl">
                <HomeText en="Tour Highlights" de="Höhepunkte der Tour" />
              </h2>

              <div className="mt-7 grid gap-4 sm:grid-cols-2">

                {tour.highlights.map((item, index) => (

                  <div
                    key={`${item}-${index}`}
                    className="group flex items-center gap-4 rounded-[24px] border border-slate-200/80 bg-white p-5 shadow-[0_8px_28px_rgba(15,23,42,0.05)] transition-all duration-300 hover:-translate-y-1 hover:border-orange-200 hover:shadow-[0_18px_40px_rgba(15,23,42,0.1)]"
                  >

                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-blue-50 text-blue-700 transition-all duration-300 group-hover:bg-orange-50 group-hover:text-orange-600">

                      <HighlightIcon
                        text={item}
                        className="h-6 w-6"
                      />

                    </div>

                    <h3 className="font-bold leading-6 text-blue-950">

                      <TourText slug={tour.slug} value={item} />

                    </h3>

                  </div>

                ))}

              </div>

            </section>

            {/* IMPORTANT NOTES */}

            <section className="mt-16">

              <div className="flex items-center gap-3">

                <span className="h-px w-10 bg-orange-500" />

                <p className="text-xs font-bold uppercase tracking-[0.25em] text-orange-500">
                  <HomeText en="Before You Go" de="Vor der Abreise" />
                </p>

              </div>

              <h2 className="mt-4 text-3xl font-extrabold text-blue-950 md:text-4xl">
                <HomeText en="Important Notes" de="Wichtige Hinweise" />
              </h2>

              <div className="mt-7 space-y-3">

                {tour.notes.map((note, index) => (

                  <div
                    key={`${note}-${index}`}
                    className="flex gap-3 rounded-[22px] border border-orange-100 bg-white p-4 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md"
                  >

                    <div className="mt-1 h-2 w-2 shrink-0 rounded-full bg-orange-500" />

                    <p className="text-sm leading-7 text-gray-700">

                      <TourText slug={tour.slug} value={note} />

                    </p>

                  </div>

                ))}

              </div>

            </section>

            {relatedTours.length > 0 && (
              <section className="mt-16" aria-labelledby="related-tours-heading">
                <div className="flex items-center gap-3">
                  <span className="h-px w-10 bg-orange-500" />
                  <p className="text-xs font-bold uppercase tracking-[0.25em] text-orange-500">
                    <HomeText en="Explore More" de="Mehr entdecken" fr="À découvrir" ro="Descoperă mai mult" ru="Узнайте больше" />
                  </p>
                </div>
                <h2 id="related-tours-heading" className="mt-4 text-3xl font-extrabold text-blue-950 md:text-4xl">
                  <HomeText en="Related Tours" de="Ähnliche Ausflüge" fr="Excursions similaires" ro="Excursii similare" ru="Похожие экскурсии" />
                </h2>
                <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {relatedTours.map((related) => (
                    <Link
                      key={related.slug}
                      href={localizedHref(`/tours/${related.slug}`)}
                      className="group overflow-hidden rounded-[24px] border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-orange-200 hover:shadow-lg"
                    >
                      <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
                        <Image
                          src={related.image}
                          alt={related.name}
                          fill
                          sizes="(max-width: 768px) 100vw, 33vw"
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>
                      <div className="p-5">
                        <h3 className="font-bold text-blue-950 transition-colors group-hover:text-orange-600">
                          <TourText slug={related.slug} value={related.name} />
                        </h3>
                        <span className="mt-3 inline-flex items-center gap-2 text-sm font-bold text-orange-600">
                          <HomeText en="View Tour" de="Tour ansehen" fr="Voir l’excursion" ro="Vezi excursia" ru="Смотреть экскурсию" />
                          <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                        </span>
                      </div>
                    </Link>
                  ))}
                </div>
                {tour.destination === "hurghada" && (
                  <p className="mt-6 text-sm leading-7 text-gray-600">
                    <HomeText
                      en="Planning your stay? Explore our Hurghada visitor guide for more ideas and activities."
                      de="Planen Sie Ihren Aufenthalt? Entdecken Sie unseren Hurghada-Reiseführer mit weiteren Ideen und Aktivitäten."
                      fr="Vous préparez votre séjour ? Consultez notre guide de Hurghada pour découvrir d’autres idées et activités."
                      ro="Îți planifici sejurul? Descoperă ghidul nostru pentru Hurghada cu mai multe idei și activități."
                      ru="Планируете отдых? Загляните в наш путеводитель по Хургаде, чтобы найти больше идей и развлечений."
                    />{" "}
                    <Link href={localizedHref("/things-to-do-in-hurghada")} className="font-bold text-orange-600 underline underline-offset-4 hover:text-orange-700">
                      <HomeText en="Things to Do in Hurghada" de="Aktivitäten in Hurghada" fr="Que faire à Hurghada" ro="Ce poți face în Hurghada" ru="Чем заняться в Хургаде" />
                    </Link>
                  </p>
                )}
              </section>
            )}

            {/* REVIEWS */}

            <div className="mt-16 rounded-[28px] border border-slate-200/80 bg-white p-7 shadow-[0_10px_35px_rgba(15,23,42,0.05)] md:p-9">

              <ReviewsList
                tourSlug={tour.slug}
              />

              <div className="mt-12 border-t border-slate-100 pt-12">

                <ReviewForm
                  tourSlug={tour.slug}
                  tourName={tour.name}
                />

              </div>

            </div>

          </div>

          {/* =================================================
              BOOKING CARD
          ================================================= */}

          <aside>

            <div className="sticky top-24 overflow-hidden rounded-[30px] border border-slate-200/80 bg-white shadow-[0_20px_60px_rgba(15,23,42,0.12)]">

              {/* Price header */}

              <div className="relative overflow-hidden bg-blue-950 p-7 text-white">

                <div className="absolute -right-16 -top-16 h-40 w-40 rounded-full bg-orange-500/10 blur-2xl" />

                <div className="absolute -bottom-20 -left-20 h-44 w-44 rounded-full bg-blue-600/20 blur-2xl" />

                <div className="relative">

                  <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.07] px-3 py-1.5">

                    <span className="h-1.5 w-1.5 rounded-full bg-orange-400" />

                    <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-blue-100">
                      <HomeText en="Starting From" de="Ab" />
                    </p>

                  </div>

                  <div className="mt-3 flex items-baseline gap-2">

                    <span className="text-5xl font-extrabold text-orange-400">

                      {tour.price > 0
                        ? <CurrencyPrice amount={tour.price} />
                        : <HomeText en="On Request" de="Auf Anfrage" />}

                    </span>

                    {tour.price > 0 && (

                      <span className="text-sm text-blue-200">

                        / <HomeText en="person" de="Person" />

                      </span>

                    )}

                  </div>

                  <p className="mt-3 text-sm leading-6 text-blue-200">

                    <HomeText en="Secure your place and enjoy a professionally organized experience in Hurghada" de="Sichern Sie sich Ihren Platz und genießen Sie ein professionell organisiertes Erlebnis in Hurghada." />

                  </p>

                </div>

              </div>

              {/* Card content */}

              <div className="p-7">

                <div className="space-y-1">

                  {/* Type */}

                  <div className="flex items-center justify-between gap-4 border-b border-gray-100 py-4">

                    <div className="flex items-center gap-3 text-gray-600">

                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-50 text-orange-600">

                        <TagIcon className="h-4 w-4" />

                      </div>

                      <span className="text-sm font-medium">

                        <HomeText en="Type" de="Art der Tour" />

                      </span>

                    </div>

                    <span className="max-w-[170px] text-right text-sm font-bold text-blue-950">

                      <TourText slug={tour.slug} value={tour.type} />

                    </span>

                  </div>

                  {/* Destination */}

                  <div className="flex items-center justify-between gap-4 border-b border-gray-100 py-4">

                    <div className="flex items-center gap-3 text-gray-600">

                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-700">

                        <MapPinIcon className="h-4 w-4" />

                      </div>

                      <span className="text-sm font-medium">

                        <HomeText en="Destination" de="Reiseziel" />

                      </span>

                    </div>

                    <span className="text-right text-sm font-bold capitalize text-blue-950">

                      <TourText slug={tour.slug} value={tour.destination === "hurghada" ? "Hurghada" : tour.destination === "luxor" ? "Luxor" : tour.destination === "cairo" ? "Cairo" : "Sharm El Sheikh"} />

                    </span>

                  </div>

                  {/* Duration */}

                  <div className="flex items-center justify-between gap-4 border-b border-gray-100 py-4">

                    <div className="flex items-center gap-3 text-gray-600">

                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-50 text-orange-600">

                        <ClockIcon className="h-4 w-4" />

                      </div>

                      <span className="text-sm font-medium">

                        <HomeText en="Duration" de="Dauer" />

                      </span>

                    </div>

                    <span className="max-w-[170px] text-right text-sm font-bold text-blue-950">

                      <TourText slug={tour.slug} value={tour.duration} />

                    </span>

                  </div>

                  {/* Pickup */}

                  <div className="flex items-center justify-between gap-4 py-4">

                    <div className="flex items-center gap-3 text-gray-600">

                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-700">

                        <CarIcon className="h-4 w-4" />

                      </div>

                      <span className="text-sm font-medium">

                        <HomeText en="Pickup" de="Abholung" />

                      </span>

                    </div>

                    <span className="max-w-[170px] text-right text-sm font-bold text-blue-950">

                      <TourText slug={tour.slug} value={tour.pickup} />

                    </span>

                  </div>

                </div>

                {/* Book button */}

                {tour.available ? (

                  <Link
                    href={localizedHref(`/tours/${tour.slug}/book${
                      fromCategory
                        ? `?fromCategory=${encodeURIComponent(
                            fromCategory
                          )}`
                        : ""
                    }`)}
                    className="group mt-6 flex w-full items-center justify-center gap-3 rounded-2xl bg-orange-500 py-4 text-center text-lg font-bold text-white shadow-lg shadow-orange-200 transition-all duration-300 hover:-translate-y-0.5 hover:bg-orange-600 hover:shadow-xl hover:shadow-orange-200"
                  >

                    <HomeText en="Book Now" de="Jetzt buchen" />

                    <ArrowRightIcon className="h-5 w-5 transition-transform group-hover:translate-x-1" />

                  </Link>

                ) : (

                  <div className="mt-6 w-full rounded-2xl bg-slate-100 py-4 text-center text-lg font-bold text-gray-400">

                    <HomeText en="Coming Soon" de="Demnächst verfügbar" />

                  </div>

                )}

                {/* Back */}

                <Link
                  href={backToTours}
                  className="group mt-5 flex items-center justify-center gap-2 rounded-2xl border border-slate-200 py-3.5 text-sm font-bold text-blue-900 transition-all duration-300 hover:border-orange-200 hover:bg-orange-50 hover:text-orange-500"
                >

                  <ArrowLeftIcon className="h-4 w-4 transition-transform group-hover:-translate-x-1" />

                  <HomeText en="Back to Tours" de="Zurück zu den Touren" />

                </Link>

              </div>

            </div>

          </aside>

        </div>

      </section>

      {/* =====================================================
          BOTTOM CTA
      ===================================================== */}

      <section className="relative overflow-hidden bg-blue-950 px-6 py-20 text-white md:py-24">

        <div className="absolute -left-32 top-0 h-80 w-80 rounded-full bg-blue-700/20 blur-3xl" />

        <div className="absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-orange-500/10 blur-3xl" />

        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-orange-400/50 to-transparent" />

        <div className="relative mx-auto max-w-4xl text-center">

          <div className="inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.07] px-5 py-2.5 shadow-lg shadow-blue-950/20 backdrop-blur-xl">

            <span className="h-1.5 w-1.5 rounded-full bg-orange-400" />

            <p className="text-xs font-bold uppercase tracking-[0.3em] text-orange-400">

              <HomeText en="Ready To Explore?" de="Bereit zum Entdecken?" />

            </p>

            <span className="h-1.5 w-1.5 rounded-full bg-orange-400" />

          </div>

          <h2 className="mt-6 text-4xl font-extrabold leading-tight md:text-6xl">

            <HomeText en="Ready to Book Your" de="Bereit, Ihr nächstes" />

            <span className="block text-orange-400">

              <HomeText en="Adventure?" de="Abenteuer zu buchen?" />

            </span>

          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-blue-100">

            <HomeText en={`Reserve your ${tour.name} experience and enjoy an unforgettable day in Hurghada with Via Blue`} de={`Buchen Sie Ihr Erlebnis „${germanTourCopy(tour.slug, "name", tour.name)}“ und genießen Sie einen unvergesslichen Tag in Hurghada mit Via Blue.`} fr={`Réservez votre expérience ${frenchTourCopy(tour.slug, "name", tour.name)} et profitez d’une journée inoubliable à Hurghada avec Via Blue`} ro={`Rezervă experiența ${romanianTourCopy(tour.slug, "name", tour.name)} și bucură-te de o zi de neuitat în Hurghada alături de Via Blue`} ru={`Забронируйте экскурсию «${russianTourCopy(tour.slug, "name", tour.name)}» и проведите незабываемый день в Хургаде с Via Blue`} />

          </p>

          {tour.available ? (

            <Link
              href={localizedHref(`/tours/${tour.slug}/book${
                fromCategory
                  ? `?fromCategory=${encodeURIComponent(
                      fromCategory
                    )}`
                  : ""
              }`)}
              className="group mt-8 inline-flex items-center justify-center gap-3 rounded-2xl bg-orange-500 px-8 py-4 font-bold text-white shadow-lg shadow-orange-950/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-orange-600 hover:shadow-xl"
            >

              <HomeText en={`Book ${tour.name}`} de={`${germanTourCopy(tour.slug, "name", tour.name)} buchen`} fr={`Réserver ${frenchTourCopy(tour.slug, "name", tour.name)}`} ro={`Rezervă ${romanianTourCopy(tour.slug, "name", tour.name)}`} ru={`Забронировать: ${russianTourCopy(tour.slug, "name", tour.name)}`} />

              <ArrowRightIcon className="h-5 w-5 transition-transform group-hover:translate-x-1" />

            </Link>

          ) : (

            <div className="mt-8 inline-block rounded-2xl border border-white/10 bg-white/10 px-8 py-4 font-bold text-gray-300 backdrop-blur">

              <HomeText en="Coming Soon" de="Demnächst verfügbar" />

            </div>

          )}

        </div>

      </section>

    </main>
  );
}