"use client";

import CurrencyPrice from "@/app/components/CurrencyPrice";

import Image from "next/image";
import Link from "next/link";
import { Suspense, useEffect, useMemo, useRef, useState, useTransition } from "react";
import { useSearchParams } from "next/navigation";

import HomeText from "@/app/components/HomeText";
import { useSiteLocale } from "@/app/components/LocaleProvider";
import TourText from "@/app/components/TourText";
import TourRating from "@/app/components/TourRating";

import {
  tours,
  tourCategories,
  tourCategoryMap,
} from "@/data/tours";

const germanTourCategories: Record<string, string> = {
  "islands-boat-trips": "Inseln & Bootsausflüge",
  "snorkeling-diving": "Schnorcheln & Tauchen",
  "sea-water-activities": "Wasseraktivitäten",
  "dolphin-experiences": "Delfin-Erlebnisse",
  "desert-adventures": "Wüstenabenteuer",
  "egypt-tours-excursions": "Ägypten-Touren & Ausflüge",
  "family-attractions": "Familienattraktionen",
};

/* =========================================================
   ICONS
========================================================= */

function ClockIcon({ className = "h-4 w-4" }: { className?: string }) {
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

function WavesIcon({ className = "h-5 w-5" }: { className?: string }) {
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
        d="M3 9c2.2 0 2.2-2 4.5-2S9.8 9 12 9s2.2-2 4.5-2S18.8 9 21 9"
      />
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M3 14c2.2 0 2.2-2 4.5-2s2.3 2 4.5 2 2.2-2 4.5-2 2.3 2 4.5 2"
      />
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M3 19c2.2 0 2.2-2 4.5-2s2.3 2 4.5 2 2.2-2 4.5-2 2.3 2 4.5 2"
      />
    </svg>
  );
}

function FishIcon({ className = "h-5 w-5" }: { className?: string }) {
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
        d="M4 12s3-5 9-5c3 0 5 2 7 5-2 3-4 5-7 5-6 0-9-5-9-5z"
      />
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M4 12l-3-3v6l3-3z"
      />
      <circle
        cx="15.5"
        cy="10"
        r="0.8"
        fill="currentColor"
        stroke="none"
      />
    </svg>
  );
}

function DolphinIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      className={className}
      aria-hidden="true"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M4 15c3-1 4-3 4-6 2 2 4 2 6 1-1 3-3 5-6 6"
      />
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M14 10c1-3 3-4 5-3-1 1-1 2-1 3 2 0 3 1 4 2-3 2-6 2-8-2z"
      />
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M8 16c2 2 5 3 8 2"
      />
    </svg>
  );
}

function DesertIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      className={className}
      aria-hidden="true"
    >
      <circle cx="17" cy="7" r="3" />
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M3 19c3-4 6-5 9-3 2 1.3 4 1.2 6-.2 1.2-.8 2.2-.8 3 0"
      />
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M8 16c1-2 2-4 4-5"
      />
    </svg>
  );
}

function LandmarkIcon({ className = "h-5 w-5" }: { className?: string }) {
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
        d="M3 10h18L12 4 3 10z"
      />
      <path
        strokeLinecap="round"
        d="M5 10v8M9 10v8M15 10v8M19 10v8M3 20h18"
      />
    </svg>
  );
}

function FamilyIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      className={className}
      aria-hidden="true"
    >
      <circle cx="9" cy="8" r="3" />
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M3 20v-1a6 6 0 0112 0v1"
      />
      <circle cx="17" cy="9" r="2.2" />
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M15 14a4.5 4.5 0 016 4v2"
      />
    </svg>
  );
}

function ArrowRightIcon({ className = "h-4 w-4" }: { className?: string }) {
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

function MapPinIcon({ className = "h-4 w-4" }: { className?: string }) {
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

function SparklesIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      className={className}
      aria-hidden="true"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M12 3l1.4 4.1L17.5 8.5l-4.1 1.4L12 14l-1.4-4.1-4.1-1.4 4.1-1.4L12 3z"
      />
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M19 14l.7 2.3L22 17l-2.3.7L19 20l-.7-2.3L16 17l2.3-.7L19 14z"
      />
    </svg>
  );
}


/* =========================================================
   TOUR ICON
========================================================= */

function TourTypeIcon({
  tour,
  className = "h-5 w-5",
}: {
  tour: {
    name: string;
    type: string;
    slug: string;
  };
  className?: string;
}) {
  const text =
    `${tour.name} ${tour.type} ${tour.slug}`.toLowerCase();

  if (
    text.includes("spa") ||
    text.includes("massage") ||
    text.includes("wellness") ||
    text.includes("relax")
  ) {
    return <SparklesIcon className={className} />;
  }

  if (
    text.includes("safari") ||
    text.includes("desert") ||
    text.includes("quad") ||
    text.includes("bedouin") ||
    text.includes("buggy") ||
    text.includes("jeep")
  ) {
    return <DesertIcon className={className} />;
  }

  if (
    text.includes("dolphin") ||
    text.includes("dolphinarium")
  ) {
    return <DolphinIcon className={className} />;
  }

  if (
    text.includes("diving") ||
    text.includes("snorkel") ||
    text.includes("reef") ||
    text.includes("diver")
  ) {
    return <FishIcon className={className} />;
  }

  if (
    text.includes("island") ||
    text.includes("mahmya") ||
    text.includes("paradise") ||
    text.includes("orange bay") ||
    text.includes("hula")
  ) {
    return <IslandIcon className={className} />;
  }

  if (
    text.includes("boat") ||
    text.includes("cruise") ||
    text.includes("yacht") ||
    text.includes("sailing")
  ) {
    return <BoatIcon className={className} />;
  }

  if (
    text.includes("water") ||
    text.includes("parasailing") ||
    text.includes("banana") ||
    text.includes("sofa") ||
    text.includes("aqua") ||
    text.includes("sea")
  ) {
    return <WavesIcon className={className} />;
  }

  if (
    text.includes("cairo") ||
    text.includes("luxor") ||
    text.includes("museum") ||
    text.includes("egypt") ||
    text.includes("pyramid") ||
    text.includes("temple")
  ) {
    return <LandmarkIcon className={className} />;
  }

  if (
    text.includes("family") ||
    text.includes("aquarium") ||
    text.includes("kids") ||
    text.includes("children")
  ) {
    return <FamilyIcon className={className} />;
  }

  return <BoatIcon className={className} />;
}


/* =========================================================
   PAGE
========================================================= */

function ToursPageContent() {
  const { locale } = useSiteLocale();
  const localizedHref = (path: string) => locale === "en" ? path : `/${locale}${path === "/" ? "" : path}`;
  const categoryKeys = Object.keys(tourCategories) as Array<
    keyof typeof tourCategories
  >;

  const searchParams = useSearchParams();

  const urlCategory = searchParams.get("category");

  const validUrlCategory =
    urlCategory &&
    categoryKeys.includes(
      urlCategory as keyof typeof tourCategories
    )
      ? (urlCategory as keyof typeof tourCategories)
      : null;

  const [activeCategory, setActiveCategory] =
    useState<keyof typeof tourCategories>(
      validUrlCategory ?? "islands-boat-trips"
    );
  const [, startCategoryTransition] = useTransition();

  const categoryCarouselRef = useRef<HTMLDivElement | null>(null);
  const categoryScrollTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const categoryScrollFrameRef = useRef<number | null>(null);
  const repeatedCategoryKeys = [...categoryKeys, ...categoryKeys, ...categoryKeys];

  useEffect(() => {
    const el = categoryCarouselRef.current;
    if (!el) return;
    const initial = categoryKeys.indexOf(activeCategory);
    const item = el.querySelector<HTMLButtonElement>(`[data-carousel-index="${categoryKeys.length + Math.max(initial, 0)}"]`);
    if (item) el.scrollLeft = item.offsetLeft - (el.clientWidth - item.offsetWidth) / 2;
  }, []);

  const syncCategoryFromScroll = () => {
    const el = categoryCarouselRef.current;
    if (!el) return;

    // Read the centered item once per animation frame; avoid measuring every button.
    if (categoryScrollFrameRef.current === null) {
      categoryScrollFrameRef.current = window.requestAnimationFrame(() => {
        categoryScrollFrameRef.current = null;
        const first = el.querySelector<HTMLButtonElement>('[data-carousel-index="0"]');
        const second = el.querySelector<HTMLButtonElement>('[data-carousel-index="1"]');
        if (!first || !second) return;

        const itemWidth = first.offsetWidth;
        const itemStep = second.offsetLeft - first.offsetLeft;
        if (!itemStep) return;

        const centeredPosition = el.scrollLeft + el.clientWidth / 2;
        const nearest = Math.max(
          0,
          Math.min(
            repeatedCategoryKeys.length - 1,
            Math.round((centeredPosition - first.offsetLeft - itemWidth / 2) / itemStep)
          )
        );
        const category = categoryKeys[nearest % categoryKeys.length];

        // Update the visible category immediately while the user is swiping.
        setActiveCategory((current) => current === category ? current : category);

        const params = new URLSearchParams(window.location.search);
        if (params.get("category") !== category) {
          params.set("category", category);
          window.history.replaceState(null, "", `${window.location.pathname}?${params.toString()}`);
        }

        // Only do the invisible loop reset after scrolling has settled.
        if (categoryScrollTimerRef.current) clearTimeout(categoryScrollTimerRef.current);
        categoryScrollTimerRef.current = setTimeout(() => {
          const currentEl = categoryCarouselRef.current;
          if (!currentEl) return;
          const currentItems = currentEl.querySelectorAll<HTMLButtonElement>("[data-carousel-index]");
          if (nearest < categoryKeys.length || nearest >= categoryKeys.length * 2) {
            const target = currentItems[categoryKeys.length + (nearest % categoryKeys.length)];
            if (target) {
              currentEl.scrollLeft = target.offsetLeft - (currentEl.clientWidth - target.offsetWidth) / 2;
            }
          }
        }, 120);
      });
    }
  };

  useEffect(() => () => {
    if (categoryScrollTimerRef.current) clearTimeout(categoryScrollTimerRef.current);
    if (categoryScrollFrameRef.current !== null) cancelAnimationFrame(categoryScrollFrameRef.current);
  }, []);

  const [tourOverrides, setTourOverrides] = useState<Record<string, {
    name?: string; description?: string; image?: string; price?: number;
    childPrice?: number; infantPrice?: number; available?: boolean;
  }>>({});
  const [customTours, setCustomTours] = useState<Array<{
    slug: string; category: string; name: string; description: string; image: string;
    price: number; childPrice: number; infantPrice: number; available: boolean;
    badge: string; type: string;
  }>>([]);

  useEffect(() => {
    let cancelled = false;
    fetch("/api/tour-catalog", { cache: "no-store" })
      .then((response) => response.ok ? response.json() : null)
      .then((payload) => {
        if (!cancelled && payload?.overrides) setTourOverrides(payload.overrides);
        if (!cancelled && Array.isArray(payload?.customTours)) setCustomTours(payload.customTours);
      })
      .catch(() => undefined);
    return () => { cancelled = true; };
  }, []);

  /* =========================================================
     SYNC CATEGORY WITH URL
  ========================================================= */

  useEffect(() => {
    const category = searchParams.get("category");

    if (
      category &&
      categoryKeys.includes(
        category as keyof typeof tourCategories
      )
    ) {
      setActiveCategory(
        category as keyof typeof tourCategories
      );
    } else {
      setActiveCategory("islands-boat-trips");
    }
  }, [searchParams]);


  /* =========================================================
     SCROLL TOP
  ========================================================= */

  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "instant",
    });
  }, []);


  /* =========================================================
     CATEGORY CHANGE
  ========================================================= */

  const handleCategoryChange = (
    category: keyof typeof tourCategories
  ) => {
    startCategoryTransition(() => setActiveCategory(category));

    const params = new URLSearchParams(
      searchParams.toString()
    );

    params.set("category", category);

    window.history.pushState(
      null,
      "",
      `${window.location.pathname}?${params.toString()}`
    );

    // Keep the page position steady; the carousel itself handles category navigation.
  };


  /* =========================================================
     FILTER TOURS
  ========================================================= */

  const categoryTours = useMemo(() => {
    const builtIn = Object.values(tours)
      .filter((tour) => tourCategoryMap[tour.slug as keyof typeof tourCategoryMap] === activeCategory)
      .map((tour) => ({ ...tour, ...(tourOverrides[tour.slug] ?? {}) }));
    const custom = customTours
      .filter((tour) => tour.category === activeCategory)
      .map((tour) => ({
        ...tour,
        destination: "hurghada" as const,
        gallery: [tour.image],
        overview: tour.description,
        duration: "To be confirmed",
        pickup: "Hotel pickup",
        schedule: "To be confirmed",
        program: [], highlights: [], included: [], excluded: [], notes: [],
        seo: { title: `${tour.name} | Via Blue`, description: tour.description, keywords: [] },
      } as unknown as (typeof tours)[keyof typeof tours]));
    return [...builtIn, ...custom];
  }, [activeCategory, tourOverrides, customTours]);

  return (
    <main className="min-h-screen bg-slate-50">

      {/* =====================================================
          HERO
      ===================================================== */}

      <section className="relative overflow-hidden bg-blue-950 px-6 py-16 text-white md:py-24">

        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(37,99,235,0.28),_transparent_34%),radial-gradient(circle_at_bottom_right,_rgba(249,115,22,0.14),_transparent_34%)]" />

        <div className="absolute -left-32 -top-32 h-[360px] w-[360px] rounded-full bg-blue-700/20 blur-3xl" />

        <div className="absolute -bottom-40 -right-32 h-[420px] w-[420px] rounded-full bg-orange-500/10 blur-3xl" />

        <div className="absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-400/5 blur-3xl" />

        <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-orange-400/50 to-transparent" />

        <div className="relative mx-auto max-w-5xl text-center">

          <div className="mx-auto inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.07] px-4 py-2 shadow-lg shadow-blue-950/20 backdrop-blur-xl">

            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-orange-500/15 text-orange-400">
              <SparklesIcon className="h-3.5 w-3.5" />
            </span>

            <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-orange-300 sm:text-xs">
              <HomeText en="Via Blue Experiences" de="Erlebnisse mit Via Blue" />
            </p>

          </div>

          <h1 className="mt-7 text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">

            <span className="block text-white">
              <HomeText en="Discover Hurghada" de="Entdecken Sie Hurghada" />
            </span>

            <span className="mt-2 block text-orange-400">
              <HomeText en="Experience the Red Sea" de="Erleben Sie das Rote Meer" />
            </span>

          </h1>

          <div className="mx-auto mt-7 h-px w-16 bg-orange-400/70" />

          <p className="mx-auto mt-6 max-w-3xl text-sm leading-7 text-blue-100 sm:text-base md:text-lg">
            <HomeText en="Explore hand-picked boat trips, island escapes, snorkeling adventures, water activities, desert experiences and unforgettable Egypt excursions" de="Entdecken Sie ausgewählte Bootstouren, Insel-Ausflüge, Schnorchelabenteuer, Wassersport, Wüstenerlebnisse und unvergessliche Ausflüge in Ägypten." />
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">

          </div>

        </div>

      </section>


      {/* =====================================================
          CATEGORY NAVIGATION
      ===================================================== */}

      {/* =====================================================
          CATEGORY NAVIGATION
      ===================================================== */}

      <section className="relative overflow-hidden border-b border-blue-950 bg-[#071d49] py-7 md:border-slate-200/80 md:bg-white md:py-2">
  <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_15%_0%,rgba(37,99,235,0.35),transparent_45%),radial-gradient(ellipse_at_90%_100%,rgba(249,115,22,0.14),transparent_42%)] md:hidden" />
  <div className="relative mx-auto max-w-7xl">
    <div className="mb-5 flex items-end justify-between px-4 md:hidden">
      <div><p className="text-[10px] font-extrabold uppercase tracking-[0.25em] text-orange-300"><HomeText en="Explore experiences" de="Erlebnisse entdecken" /></p><p className="mt-1 text-xl font-bold tracking-tight text-white"><HomeText en="Find your next escape" de="Finde dein nächstes Erlebnis" /></p></div>
      <span className="pb-1 text-[10px] font-semibold tracking-wide text-blue-200/75"><HomeText en="Swipe to explore" de="Wischen zum Entdecken" /></span>
    </div>
    <div ref={categoryCarouselRef} onScroll={syncCategoryFromScroll} className="relative flex snap-x snap-mandatory items-center gap-1 overflow-x-auto px-[calc(50%-76px)] py-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:hidden">
      {repeatedCategoryKeys.map((category, index) => {
        const isActive = activeCategory === category && index >= categoryKeys.length && index < categoryKeys.length * 2;
        return (
          <button
            key={`${category}-${index}`}
            data-carousel-index={index}
            type="button"
            onClick={() => {
              const el = categoryCarouselRef.current;
              const target = el?.querySelector<HTMLButtonElement>(`[data-carousel-index="${index}"]`);
              if (el && target) el.scrollTo({ left: target.offsetLeft - (el.clientWidth - target.offsetWidth) / 2, behavior: "smooth" });
            }}
            aria-pressed={isActive}
            className={isActive
              ? "relative z-20 flex h-[46px] min-w-[152px] shrink-0 snap-center [scroll-snap-stop:always] items-center gap-2 rounded-full border border-orange-300/80 bg-white px-2.5 text-left text-blue-950 shadow-[0_4px_14px_rgba(0,0,0,0.16)] transition-colors duration-200"
              : "relative z-10 flex h-[46px] min-w-[152px] shrink-0 snap-center [scroll-snap-stop:always] items-center gap-2 rounded-full border border-white/15 bg-white/10 px-2.5 text-left text-white/75 opacity-45 blur-[1px] transition-colors duration-200"}
          >
            <span className={isActive ? "flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-950 text-orange-400" : "flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/10 text-white"}>
              <TourTypeIcon tour={{ name: tourCategories[category], type: tourCategories[category], slug: category }} className="h-4 w-4" />
            </span>
            <span className={isActive ? "min-w-0 text-xs font-extrabold leading-tight" : "min-w-0 text-xs font-bold leading-tight"}>
              <HomeText en={tourCategories[category]} de={germanTourCategories[category] ?? tourCategories[category]} />
            </span>
          </button>
        );
      })}
    </div>
    <div className="hidden grid-cols-2 gap-2.5 sm:grid-cols-3 md:grid md:grid-cols-4 lg:grid-cols-7">
      {categoryKeys.map((category) => { const isActive = activeCategory === category; return <button key={category} type="button" onClick={() => handleCategoryChange(category)} aria-pressed={isActive} className={isActive ? "flex min-h-[52px] items-center justify-center gap-2 rounded-xl border border-blue-950 bg-blue-950 px-3 py-2.5 text-xs font-extrabold text-white" : "flex min-h-[52px] items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-50/70 px-3 py-2.5 text-xs font-extrabold text-blue-950"}><TourTypeIcon tour={{ name: tourCategories[category], type: tourCategories[category], slug: category }} className="h-3.5 w-3.5" /><HomeText en={tourCategories[category]} de={germanTourCategories[category] ?? tourCategories[category]} /></button>; })}
    </div>
  </div>
</section>

      {/* =====================================================
          TOURS
      ===================================================== */}

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-5 md:px-6 md:py-20">

        {/* CATEGORY HEADER */}

        <div className="mb-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">

          <div>

            <div className="flex items-center gap-3">

              <span className="h-px w-10 bg-orange-500" />

              <p className="text-xs font-bold uppercase tracking-[0.3em] text-orange-500">
                <HomeText en="Explore Category" de="Kategorie entdecken" />
              </p>

            </div>

            <h2 className="mt-4 text-3xl font-bold tracking-tight text-blue-950 sm:text-4xl">
              <HomeText en={tourCategories[activeCategory]} de={germanTourCategories[activeCategory] ?? tourCategories[activeCategory]} />
            </h2>

            <p className="mt-3 max-w-2xl text-base leading-7 text-gray-600">
              <HomeText en="Find the perfect experience for your Hurghada holiday and make your time in the Red Sea unforgettable" de="Finden Sie das passende Erlebnis für Ihren Urlaub in Hurghada und machen Sie Ihre Zeit am Roten Meer unvergesslich." />
            </p>

          </div>

          <div className="flex w-fit items-center gap-3 rounded-2xl border border-blue-100 bg-white px-5 py-3 shadow-sm">

            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-blue-900">
              <BoatIcon className="h-4 w-4" />
            </div>

            <div>

              <p className="text-xs font-medium text-gray-400">
                <HomeText en="Available" de="Verfügbar" />
              </p>

              <p className="text-sm font-bold text-blue-950">
                {categoryTours.length}{" "}
                {categoryTours.length === 1
                  ? <HomeText en="experience" de="Erlebnis" />
                  : <HomeText en="experiences" de="Erlebnisse" />}
              </p>

            </div>

          </div>

        </div>


        {/* =====================================================
            TOURS GRID
        ===================================================== */}

        <div className="grid gap-5 md:gap-7 md:grid-cols-2 lg:grid-cols-3">

          {categoryTours.map((tour, index) => (

            <article
              key={tour.slug}
              className="group flex h-full cursor-pointer flex-col overflow-hidden rounded-[30px] border border-slate-200/80 bg-white shadow-[0_10px_35px_rgba(15,23,42,0.07)] transition-all duration-500 hover:-translate-y-2 hover:border-orange-200 hover:shadow-[0_25px_60px_rgba(15,23,42,0.16)] active:scale-[0.995]"
            >

              {/* =================================================
                  IMAGE
              ================================================= */}

              <Link
                href={localizedHref(`/tours/${tour.slug}?fromCategory=${activeCategory}`)}
                className="block"
              >

                <div className="relative h-64 overflow-hidden sm:h-72">

                  <Image
                    src={tour.image}
                    alt={tour.name}
                    fill
                    priority={index < 3}
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition duration-700 ease-out group-hover:scale-110"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-blue-950/90 via-blue-950/10 to-transparent" />

                  <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-blue-950/30 to-transparent" />
                  {tour.available === false && <div className="absolute left-5 top-16 rounded-full border border-white/20 bg-red-600 px-3 py-2 text-[10px] font-extrabold uppercase tracking-wide text-white shadow-lg"><HomeText en="Currently unavailable" de="Derzeit nicht verfügbar" /></div>}

                  <div className="absolute inset-0 bg-gradient-to-t from-orange-500/10 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />


                  {/* Badge */}

                  <div className="absolute left-5 top-5">

                    <span className="inline-flex items-center rounded-full border border-white/20 bg-blue-950/75 px-3.5 py-2 text-[10px] font-extrabold uppercase tracking-[0.12em] text-white shadow-lg backdrop-blur-md">
                      <TourText slug={tour.slug} value={tour.badge} />
                    </span>

                  </div>


                  {/* Bottom information */}

                  <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4">

                    <div className="flex min-w-0 items-center gap-3 text-white">

                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-white/20 bg-white/15 shadow-lg backdrop-blur-md transition-transform duration-300 group-hover:scale-105">

                        <TourTypeIcon
                          tour={tour}
                          className="h-5 w-5"
                        />

                      </div>

                      <span className="truncate text-xs font-bold uppercase tracking-[0.12em] text-white/90">
                        <TourText slug={tour.slug} value={tour.type} />
                      </span>

                    </div>

                    <div className="shrink-0 rounded-2xl border border-white/20 bg-blue-950/80 px-4 py-2.5 text-white shadow-lg backdrop-blur-md">

                      <p className="text-[9px] font-semibold uppercase tracking-wider text-blue-200">
                        <HomeText en="From" de="Ab" />
                      </p>

                      <p className="text-base font-extrabold">
                        {tour.price > 0
                          ? <CurrencyPrice amount={tour.price} />
                          : <HomeText en="On request" de="Auf Anfrage" />}
                      </p>

                    </div>

                  </div>

                </div>


                {/* =================================================
                    CONTENT
                ================================================= */}

                <div className="flex flex-1 flex-col p-6">

                  <h3 className="line-clamp-2 min-h-[56px] text-xl font-bold leading-7 text-blue-950 transition-colors duration-300 group-hover:text-orange-500">
                    <TourText slug={tour.slug} value={tour.name} field="name" />
                  </h3>
                  <TourRating tourSlug={tour.slug} />


                  {/* Description */}

                  <p className="mt-4 line-clamp-3 text-sm leading-7 text-gray-600">
                    <TourText slug={tour.slug} value={tour.description} field="description" />
                  </p>


                  {/* Details */}

                  <div className="mt-6 grid grid-cols-2 gap-2">

                    <div className="flex min-w-0 items-center gap-2 rounded-2xl border border-slate-100 bg-slate-50 px-3 py-2.5 transition-all duration-300 group-hover:border-blue-100">

                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-white text-blue-700 shadow-sm">

                        <ClockIcon className="h-4 w-4" />

                      </div>

                      <div className="min-w-0">

                        <p className="text-[10px] font-semibold uppercase tracking-wide text-gray-400">
                          <HomeText en="Duration" de="Dauer" />
                        </p>

                        <p className="truncate text-xs font-bold text-gray-700">
                          <TourText slug={tour.slug} value={tour.duration} />
                        </p>

                      </div>

                    </div>


                    <div className="flex min-w-0 items-center gap-2 rounded-2xl border border-slate-100 bg-slate-50 px-3 py-2.5 transition-all duration-300 group-hover:border-orange-100">

                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-white text-orange-500 shadow-sm">

                        <MapPinIcon className="h-4 w-4" />

                      </div>

                      <div className="min-w-0">

                        <p className="text-[10px] font-semibold uppercase tracking-wide text-gray-400">
                          <HomeText en="Destination" de="Reiseziel" />
                        </p>

                        <p className="truncate text-xs font-bold text-gray-700">
                          <TourText slug={tour.slug} value={tour.destination === "hurghada" ? "Hurghada" : tour.destination === "luxor" ? "Luxor" : tour.destination === "cairo" ? "Cairo" : "Sharm El Sheikh"} />
                        </p>

                      </div>

                    </div>

                  </div>


                  {/* Price */}

                  <div className="mt-6 border-t border-gray-100 pt-5">

                    <div className="flex items-center justify-between gap-4">

                      <div>

                        <p className="text-xs font-medium text-gray-400">
                          <HomeText en="Starting from" de="Ab" />
                        </p>

                        <div className="mt-0.5 flex items-baseline gap-1">

                          <span className="text-2xl font-extrabold text-orange-500">
                            {tour.price > 0
                              ? <CurrencyPrice amount={tour.price} />
                              : <HomeText en="On request" de="Auf Anfrage" />}
                          </span>

                          {tour.price > 0 && (

                            <span className="text-xs text-gray-400">
                              / <HomeText en="person" de="Person" />
                            </span>

                          )}

                        </div>

                      </div>

                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-blue-100 bg-blue-50 text-blue-950 transition-all duration-300 group-hover:border-orange-500 group-hover:bg-orange-500 group-hover:text-white group-hover:shadow-lg group-hover:shadow-orange-500/25">

                        <ArrowRightIcon className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />

                      </div>

                    </div>

                  </div>

                </div>

              </Link>


              {/* =================================================
                  BUTTONS
              ================================================= */}

              <div className="grid grid-cols-2 gap-3 px-6 pb-6">

                <Link
                  href={localizedHref(`/tours/${tour.slug}?fromCategory=${activeCategory}`)}
                  className="group/button flex items-center justify-center rounded-2xl border border-blue-950 bg-white px-3 py-3 text-center text-sm font-bold text-blue-950 transition-all duration-300 hover:-translate-y-0.5 hover:bg-blue-950 hover:text-white hover:shadow-lg active:scale-[0.98]"
                >
                  <HomeText en="View Tour" de="Tour ansehen" />
                  <ArrowRightIcon className="ml-1.5 h-4 w-4 opacity-0 transition-all duration-300 group-hover/button:translate-x-1 group-hover/button:opacity-100" />
                </Link>

                {tour.available ? (

                  <Link
                    href={localizedHref(`/tours/${tour.slug}/book?fromCategory=${activeCategory}`)}
                    className="flex items-center justify-center rounded-2xl bg-gradient-to-r from-orange-500 to-orange-600 px-3 py-3 text-center text-sm font-bold text-white shadow-md shadow-orange-500/20 transition-all duration-300 hover:-translate-y-0.5 hover:from-orange-600 hover:to-orange-700 hover:shadow-xl hover:shadow-orange-500/25 active:scale-[0.98]"
                  >
                    <HomeText en="Book Now" de="Jetzt buchen" />
                  </Link>

                ) : (

                  <div className="flex items-center justify-center rounded-2xl bg-slate-100 px-3 py-3 text-center text-sm font-bold text-gray-400">
                    <HomeText en="Coming Soon" de="Demnächst verfügbar" />
                  </div>

                )}

              </div>

            </article>

          ))}

        </div>


        {/* =====================================================
            EMPTY STATE
        ===================================================== */}

        {categoryTours.length === 0 && (

          <div className="rounded-[30px] border border-slate-200 bg-white px-6 py-24 text-center shadow-[0_10px_35px_rgba(15,23,42,0.06)]">

            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-blue-50 text-blue-900">

              <BoatIcon className="h-8 w-8" />

            </div>

            <h3 className="mt-7 text-2xl font-bold text-blue-950">
              <HomeText en="No experiences available" de="Keine Erlebnisse verfügbar" />
            </h3>

            <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-gray-500">
              <HomeText en="New experiences are being added soon. Explore another category to discover more of Hurghada." de="Wir fügen bald neue Erlebnisse hinzu. Entdecken Sie weitere Angebote in einer anderen Kategorie." />
            </p>

          </div>

        )}


        {/* =====================================================
            BOTTOM CTA
        ===================================================== */}

        <div className="relative mt-16 overflow-hidden rounded-[32px] border border-blue-900/20 bg-blue-950 px-7 py-10 text-white shadow-[0_20px_60px_rgba(15,23,42,0.18)] md:px-12 md:py-12">

          <div className="absolute -right-24 -top-24 h-64 w-64 rounded-full bg-orange-500/10 blur-3xl" />

          <div className="absolute -bottom-32 -left-24 h-72 w-72 rounded-full bg-blue-500/20 blur-3xl" />

          <div className="relative flex flex-col gap-8 md:flex-row md:items-center md:justify-between">

            <div className="max-w-2xl">

              <div className="flex items-center gap-3">

                <span className="h-px w-8 bg-orange-400" />

                <p className="text-xs font-bold uppercase tracking-[0.25em] text-orange-400">
                  <HomeText en="Can't Decide?" de="Du bist unentschlossen?" />
                </p>

              </div>

              <h3 className="mt-4 text-2xl font-bold sm:text-3xl">
                <HomeText en="Find the perfect experience for your holiday" de="Finde das perfekte Erlebnis für deinen Urlaub" />
              </h3>

              <p className="mt-3 text-sm leading-7 text-blue-200 sm:text-base">
                <HomeText en="Browse all our experiences and choose what fits your time, budget and holiday plans" de="Entdecke unsere Erlebnisse und wähle passend zu deiner Zeit, deinem Budget und deinen Urlaubsplänen" />
              </p>

            </div>

            <Link
              href={localizedHref("/tours")}
              className="group flex shrink-0 items-center justify-center gap-3 rounded-2xl bg-gradient-to-r from-orange-500 to-orange-600 px-7 py-4 font-bold text-white shadow-lg shadow-orange-950/20 transition-all duration-300 hover:-translate-y-0.5 hover:from-orange-600 hover:to-orange-700 hover:shadow-xl"
            >
              <HomeText en="Explore All Tours" de="Alle Ausflüge entdecken" />

              <ArrowRightIcon className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Link>

          </div>

        </div>

        <div className="mt-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-orange-500">
              {locale === "it" ? "Pianifica la tua vacanza" : locale === "ru" ? "Планирование отдыха" : locale === "ro" ? "Planifică-ți vacanța" : locale === "fr" ? "Préparez votre séjour" : locale === "de" ? "Urlaub planen" : "Plan your holiday"}
            </p>
            <h2 className="mt-3 text-2xl font-bold text-blue-950 sm:text-3xl">
              {locale === "it" ? "Cosa fare a Hurghada: guida locale" : locale === "ru" ? "Путеводитель по Хургаде: чем заняться" : locale === "ro" ? "Ghid Hurghada: ce poți face" : locale === "fr" ? "Guide de Hurghada : que faire ?" : locale === "de" ? "Hurghada-Reiseführer: Was kann man unternehmen?" : "Things to Do in Hurghada: Local Guide"}
            </h2>
            <p className="mt-3 leading-7 text-slate-600">
              {locale === "it" ? "Confronta gite in barca e alle isole, snorkeling, immersioni, safari nel deserto ed escursioni in Egitto per scegliere la vacanza ideale." : locale === "ru" ? "Сравните морские прогулки, острова, снорклинг, дайвинг, сафари и поездки по Египту, чтобы выбрать подходящий отдых." : locale === "ro" ? "Compară excursiile pe mare și pe insule, snorkelingul, scufundările, safariurile și excursiile prin Egipt pentru a alege experiența potrivită." : locale === "fr" ? "Comparez les sorties en mer et sur les îles, le snorkeling, la plongée, les safaris et les excursions en Égypte pour choisir l’expérience qui vous convient." : locale === "de" ? "Vergleichen Sie Bootsausflüge, Inselbesuche, Schnorcheln, Tauchen, Safaris und Ägypten-Tagesausflüge." : "Compare boat and island trips, snorkeling, diving, desert safaris and Egypt day tours to find the right experience for your holiday."}
            </p>
            <Link href={localizedHref("/things-to-do-in-hurghada")} className="mt-5 inline-flex items-center gap-2 font-bold text-orange-600 transition hover:text-blue-950">
              {locale === "it" ? "Leggi la guida locale" : locale === "ru" ? "Открыть путеводитель" : locale === "ro" ? "Citește ghidul" : locale === "fr" ? "Lire le guide" : locale === "de" ? "Reiseführer lesen" : "Read the local guide"}
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </div>
        </div>

      </section>

    </main>
  );
}

export default function ToursPage() {
  return (
    <Suspense fallback={null}>
      <ToursPageContent />
    </Suspense>
  );
}