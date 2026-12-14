import CurrencyPrice from "@/app/components/CurrencyPrice";

import Image from "next/image";
import HomeText from "@/app/components/HomeText";
import Link from "next/link";
import { getLuxuryPricing } from "@/lib/luxuryPricing";
import { getLocalizedSeo } from "@/lib/localeMetadata";
import { italianTourValue } from "@/lib/italianTourCopy";
import { polishLuxuryText } from "@/lib/polishLuxuryCopy";
import { polishTourValue } from "@/lib/polishTourCopy";

export const dynamic = "force-dynamic";

const luxuryTours = [
  {
    slug: "luxor",
    name: "Luxor Private Tour",
    description:
      "Discover the ancient temples, monuments and history of Luxor on a premium private experience",
    price: 320,
    duration: "Full Day",
    image: "/luxury-tours/luxor-private-hero.webp",
  },
  {
    slug: "cairo",
    name: "Cairo Private Tour",
    description:
      "Explore the Pyramids, Sphinx and the highlights of Cairo with a completely private experience",
    price: 300,
    duration: "Full Day",
    image: "/luxury-tours/cairo-private-hero.webp",
  },
  {
    slug: "alexandria",
    name: "Alexandria Private Tour",
    description:
      "Discover the historic city of Alexandria on a premium private experience, exploring its iconic landmarks, Mediterranean atmosphere and fascinating history",
    price: 120,
    duration: "Full Day",
    image: "/luxury-tours/alexandria-over-day-hero.webp",
  },
  {
    slug: "aswan",
    name: "Aswan Private Tour",
    description:
      "Discover the beauty and history of Aswan with a premium private tour from Hurghada",
    price: 250,
    duration: "Full Day",
    image: "/luxury-tours/aswan-private-hero.webp",
  },
  {
    slug: "speed-boat",
    name: "Private Speed Boat",
    description:
      "Enjoy an exclusive private speed boat experience across the beautiful Red Sea",
    price: 180,
    duration: "Half Day",
    image: "/luxury-tours/private-speed-boat-hero.webp",
  },
  {
    slug: "quad-safari",
    name: "Private Quad Safari",
    description:
      "Private quad safari with 1-hour and 3-hour options. Choose Single and Double Quads to match your group.",
    price: 40,
    duration: "1–3 Hours",
    image: "/luxury-tours/private-quad-safari-hero.webp",
  },
  {
    slug: "buggy-safari",
    name: "Private Buggy Safari",
    description:
      "Private 3-hour buggy program with 2-person and 4-person buggy options.",
    price: 100,
    duration: "3 Hours",
    image: "/luxury-tours/private-buggy-safari-hero.webp",
  },
  {
    slug: "private-boat",
    name: "Private Boat",
    description:
      "Enjoy an exclusive private boat experience on the Red Sea with complete privacy, comfort and flexibility",
    price: 450,
    duration: "Half Day",
    image: "/luxury-tours/private-boat-hero.webp",
  },
];


const italianLuxuryTourContent: Record<string, { name: string; description: string }> = {
  luxor: { name: "Tour privato a Luxor", description: "Scopri gli antichi templi, i monumenti e la storia di Luxor con un'esperienza privata premium." },
  cairo: { name: "Tour privato al Cairo", description: "Esplora le Piramidi, la Sfinge e i luoghi più importanti del Cairo con un'esperienza completamente privata." },
  alexandria: { name: "Tour privato ad Alessandria", description: "Scopri la storica città di Alessandria, i suoi monumenti iconici, l'atmosfera mediterranea e la sua storia affascinante." },
  aswan: { name: "Tour privato ad Assuan", description: "Scopri la bellezza e la storia di Assuan con un tour privato premium da Hurghada." },
  "speed-boat": { name: "Motoscafo privato", description: "Goditi un'esperienza esclusiva a bordo di un motoscafo privato sulle splendide acque del Mar Rosso." },
  "quad-safari": { name: "Safari privato in quad", description: "Safari privato in quad con opzioni da 1 o 3 ore. Scegli un quad singolo o doppio in base al tuo gruppo." },
  "buggy-safari": { name: "Safari privato in buggy", description: "Programma privato in buggy di 3 ore, con veicoli per 2 o 4 persone." },
  "private-boat": { name: "Barca privata", description: "Goditi un'esperienza esclusiva in barca privata sul Mar Rosso, con privacy, comfort e flessibilità." },
};

const germanTourContent: Record<string, { name: string; description: string }> = {
  luxor: { name: "Private Luxor-Tour", description: "Entdecken Sie die antiken Tempel, Monumente und die Geschichte von Luxor bei einem exklusiven privaten Erlebnis." },
  cairo: { name: "Private Kairo-Tour", description: "Erkunden Sie die Pyramiden, die Sphinx und die Höhepunkte Kairos bei einer vollständig privaten Tour." },
  alexandria: { name: "Private Alexandria-Tour", description: "Entdecken Sie die historische Stadt Alexandria mit ihren berühmten Sehenswürdigkeiten, mediterranem Flair und faszinierender Geschichte." },
  aswan: { name: "Private Assuan-Tour", description: "Entdecken Sie die Schönheit und Geschichte Assuans bei einer exklusiven privaten Tour ab Hurghada." },
  "speed-boat": { name: "Privates Schnellboot", description: "Genießen Sie eine exklusive Fahrt mit einem privaten Schnellboot über das wunderschöne Rote Meer." },
  "quad-safari": { name: "Private Quad-Safari", description: "Erleben Sie eine private Quad-Safari mit flexiblen Optionen für 1 oder 3 Stunden. Wählen Sie Einzel- und Doppelquads passend zu Ihrer Gruppe." },
  "buggy-safari": { name: "Private Buggy-Safari", description: "Erleben Sie ein privates 3-stündiges Buggy-Abenteuer mit Fahrzeugoptionen für 2 oder 4 Personen." },
  "private-boat": { name: "Privates Boot", description: "Genießen Sie eine exklusive private Bootstour am Roten Meer mit maximaler Privatsphäre, Komfort und Flexibilität." },
};

const localizedLuxuryTourContent: Record<"fr" | "ro" | "ru", Record<string, { name: string; description: string }>> = {
  fr: {
    luxor: { name: "Excursion privée à Louxor", description: "Découvrez les temples antiques, les monuments et l’histoire de Louxor lors d’une expérience privée haut de gamme." },
    cairo: { name: "Excursion privée au Caire", description: "Explorez les pyramides, le Sphinx et les sites incontournables du Caire lors d’une excursion entièrement privée." },
    alexandria: { name: "Excursion privée à Alexandrie", description: "Découvrez la ville historique d’Alexandrie, ses monuments emblématiques, son atmosphère méditerranéenne et son histoire fascinante." },
    aswan: { name: "Excursion privée à Assouan", description: "Découvrez la beauté et l’histoire d’Assouan lors d’une excursion privée haut de gamme au départ d’Hurghada." },
    "speed-boat": { name: "Bateau rapide privé", description: "Profitez d’une expérience exclusive en bateau rapide privé sur les eaux magnifiques de la mer Rouge." },
    "quad-safari": { name: "Safari privé en quad", description: "Safari privé en quad avec options d’une ou trois heures. Choisissez un quad simple ou double selon votre groupe." },
    "buggy-safari": { name: "Safari privé en buggy", description: "Programme privé de buggy de trois heures, avec des véhicules pour deux ou quatre personnes." },
    "private-boat": { name: "Bateau privé", description: "Profitez d’une sortie privée en bateau sur la mer Rouge, dans un cadre confortable, flexible et totalement exclusif." },
  },
  ro: {
    luxor: { name: "Tur privat la Luxor", description: "Descoperă templele antice, monumentele și istoria orașului Luxor într-o experiență privată premium." },
    cairo: { name: "Tur privat la Cairo", description: "Explorează Piramidele, Sfinxul și principalele atracții din Cairo într-o excursie complet privată." },
    alexandria: { name: "Tur privat la Alexandria", description: "Descoperă orașul istoric Alexandria, obiectivele sale emblematice, atmosfera mediteraneană și istoria fascinantă." },
    aswan: { name: "Tur privat la Aswan", description: "Descoperă frumusețea și istoria orașului Aswan într-un tur privat premium din Hurghada." },
    "speed-boat": { name: "Barcă rapidă privată", description: "Bucură-te de o experiență exclusivă cu barca rapidă privată pe apele frumoase ale Mării Roșii." },
    "quad-safari": { name: "Safari privat cu quadul", description: "Safari privat cu quadul, cu opțiuni de 1 sau 3 ore. Alege un quad single sau double în funcție de grup." },
    "buggy-safari": { name: "Safari privat cu buggy", description: "Program privat de buggy de 3 ore, cu vehicule pentru 2 sau 4 persoane." },
    "private-boat": { name: "Barcă privată", description: "Bucură-te de o excursie privată cu barca pe Marea Roșie, cu intimitate, confort și flexibilitate." },
  },
  ru: {
    luxor: { name: "Индивидуальная экскурсия в Луксор", description: "Откройте древние храмы, памятники и историю Луксора во время премиальной индивидуальной экскурсии." },
    cairo: { name: "Индивидуальная экскурсия в Каир", description: "Посетите пирамиды, Сфинкса и главные достопримечательности Каира в полностью индивидуальной поездке." },
    alexandria: { name: "Индивидуальная экскурсия в Александрию", description: "Откройте историческую Александрию, её знаковые достопримечательности, средиземноморскую атмосферу и богатую историю." },
    aswan: { name: "Индивидуальная экскурсия в Асуан", description: "Откройте красоту и историю Асуана во время индивидуальной экскурсии премиум-класса из Хургады." },
    "speed-boat": { name: "Частный скоростной катер", description: "Насладитесь эксклюзивной прогулкой на частном скоростном катере по прекрасным водам Красного моря." },
    "quad-safari": { name: "Индивидуальное сафари на квадроциклах", description: "Индивидуальное сафари на квадроциклах на 1 или 3 часа. Выберите одноместный или двухместный квадроцикл для вашей группы." },
    "buggy-safari": { name: "Индивидуальное сафари на багги", description: "Индивидуальная трёхчасовая программа на багги с вариантами для 2 или 4 человек." },
    "private-boat": { name: "Частная лодка", description: "Насладитесь индивидуальной прогулкой на лодке по Красному морю с комфортом, приватностью и гибкостью." },
  },
};

function UsersIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className="h-4 w-4"
      stroke="currentColor"
      strokeWidth="1.8"
    >
      <circle cx="9" cy="8" r="3" />
      <path d="M3.5 19c.5-3 2.3-4.5 5.5-4.5S14 16 14.5 19" />
      <path d="M16 5.5a3 3 0 0 1 0 5.8M17 14.7c2.3.4 3.5 1.8 4 4.3" />
    </svg>
  );
}

function ArrowRightIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className="h-4 w-4"
      stroke="currentColor"
      strokeWidth="2"
    >
      <path d="M5 12h14" />
      <path d="m13 6 6 6-6 6" />
    </svg>
  );
}

function ShieldIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className="h-5 w-5"
      stroke="currentColor"
      strokeWidth="1.7"
    >
      <path d="M12 3 20 6v5c0 5-3.3 8.2-8 10-4.7-1.8-8-5-8-10V6l8-3Z" />
      <path d="m8.5 12 2.3 2.3 4.7-4.7" />
    </svg>
  );
}

function CrownIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className="h-5 w-5"
      stroke="currentColor"
      strokeWidth="1.7"
    >
      <path d="m3 7 4.5 4L12 4l4.5 7L21 7l-2 12H5L3 7Z" />
      <path d="M5 16h14" />
    </svg>
  );
}

export default async function LuxuryToursPage() {
  const seo = await getLocalizedSeo("/luxury-tours");
  const localizedHref = (path: string) => seo.locale === "en" ? path : `/${seo.locale}${path === "/" ? "" : path}`;
  const pricing = await getLuxuryPricing();
  const displayTours = luxuryTours.map((tour) => ({
    ...tour,
    price: tour.slug === "luxor" ? pricing.luxor_limo_1
      : tour.slug === "cairo" ? pricing.cairo_old_limo_1
      : tour.slug === "speed-boat" ? pricing.speed_boat_up_to_4
      : tour.slug === "private-boat" ? pricing.private_boat_up_to_15
      : tour.slug === "quad-safari" ? pricing.quad_single_1h
      : tour.slug === "buggy-safari" ? pricing.buggy_2_seat
      : tour.price,
    description: tour.slug === "quad-safari"
      ? "Private quad safari with flexible 1-hour and 3-hour options for single and double quads."
      : tour.slug === "buggy-safari"
      ? "Private 3-hour buggy program with 2-person and 4-person vehicle options."
      : tour.description,
  }));
  return (
    <main className="min-h-screen bg-slate-50">
      {/* HERO */}
      <section className="relative overflow-hidden bg-blue-950 px-6 py-16 text-white md:px-8 md:py-24 lg:py-28">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-950 via-blue-950/95 to-blue-900" />

        <div className="absolute -left-40 -top-40 h-[420px] w-[420px] rounded-full bg-blue-700/20 blur-3xl" />

        <div className="absolute -bottom-52 -right-40 h-[520px] w-[520px] rounded-full bg-orange-500/10 blur-3xl" />

        <div className="absolute right-[15%] top-16 h-32 w-32 rounded-full border border-white/5" />

        <div className="absolute bottom-10 left-[35%] h-20 w-20 rounded-full border border-orange-400/10" />

        <div className="relative mx-auto max-w-7xl">
          <div className="max-w-4xl">
            <div className="inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-4 py-2 backdrop-blur-md">
              <span className="h-1.5 w-1.5 rounded-full bg-orange-400 shadow-[0_0_12px_rgba(251,146,60,0.8)]" />

              <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-orange-300">
                <HomeText en="Private Collection" de="Private Auswahl" />
              </p>
            </div>

            <h1 className="mt-7 max-w-4xl text-4xl font-semibold leading-[1.05] tracking-tight md:text-6xl lg:text-7xl">
              <HomeText en="Luxury Experiences" de="Luxuriöse Erlebnisse" />
              <span className="block text-orange-400">
                <HomeText en="Designed Around You" de="Für Sie gestaltet" />
              </span>
            </h1>

            <p className="mt-7 max-w-2xl text-base leading-8 text-blue-100 md:text-lg">
              <HomeText en="Discover Egypt through a collection of exclusive private experiences, premium transportation and complete flexibility — created for guests who expect more" de="Entdecken Sie Ägypten mit exklusiven privaten Erlebnissen, erstklassigen Transfers und voller Flexibilität – für Gäste mit besonderen Ansprüchen." />
            </p>

            <div className="mt-9 flex flex-wrap gap-3">
              <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-4 py-2.5 text-xs font-semibold backdrop-blur-md">
                <span className="text-orange-400">
                  <CrownIcon />
                </span>
                <HomeText en="Private Experiences" de="Private Erlebnisse" />
              </div>

              <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-4 py-2.5 text-xs font-semibold backdrop-blur-md">
                <span className="text-orange-400">
                  <ShieldIcon />
                </span>
                <HomeText en="Premium Service" de="Premium-Service" />
              </div>

              <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-4 py-2.5 text-xs font-semibold backdrop-blur-md">
                <span className="text-orange-400">
                  <UsersIcon />
                </span>
                <HomeText en="Fully Private" de="Vollständig privat" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* INTRO */}
      <section className="mx-auto max-w-7xl px-6 pb-4 pt-14 md:px-8 md:pt-20">
        <div className="flex flex-col gap-7 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3">
              <span className="h-px w-9 bg-orange-500" />

              <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-orange-500">
                <HomeText en="The Private Collection" de="Die private Auswahl" />
              </p>
            </div>

            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-blue-950 md:text-4xl">
              <HomeText en="Experiences Worth Travelling For" de="Erlebnisse, für die sich eine Reise lohnt" />
            </h2>

            <p className="mt-4 text-sm leading-7 text-gray-600 md:text-base">
              <HomeText en="From ancient wonders to private Red Sea adventures, every experience is designed around privacy, comfort and personal attention" de="Von antiken Wundern bis zu privaten Abenteuern am Roten Meer – jedes Erlebnis bietet Privatsphäre, Komfort und persönliche Betreuung." />
            </p>
          </div>

          <div className="hidden rounded-[22px] border border-slate-200 bg-white px-6 py-4 shadow-sm md:block">
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400">
              <HomeText en="Collection" de="Auswahl" />
            </p>

            <p className="mt-1 text-2xl font-bold text-blue-950">
              {luxuryTours.length}
              <span className="ml-1 text-sm font-medium text-gray-400">
                <HomeText en="exclusive experiences" de="exklusive Erlebnisse" />
              </span>
            </p>
          </div>
        </div>
      </section>

      {/* TOURS */}
      <section className="mx-auto max-w-7xl px-6 py-12 md:px-8 md:py-16">
        <div className="grid items-stretch gap-7 md:grid-cols-2 lg:grid-cols-3">
          {displayTours.map((tour) => (
            <article
              key={tour.slug}
              className="group flex h-full flex-col overflow-hidden rounded-[28px] border border-slate-200/80 bg-white shadow-sm transition duration-500 hover:-translate-y-1.5 hover:border-slate-300 hover:shadow-2xl"
            >
              {/* IMAGE */}
              <Link
                href={localizedHref(`/luxury-tours/${tour.slug}`)}
                className="block"
              >
                <div className="relative h-64 overflow-hidden bg-slate-100 md:h-68">
                  {/* Image alt must remain a plain string; HomeText returns an element. */}
                  <Image
                    src={tour.image}
                    alt={tour.name}
                    fill
                    className="object-cover transition duration-700 group-hover:scale-110"
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-blue-950/85 via-blue-950/10 to-transparent" />

                  <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-blue-950/40 to-transparent" />

                  {/* BADGE */}
                  <div className="absolute left-4 top-4 flex items-center gap-2 rounded-full border border-white/15 bg-blue-950/80 px-3.5 py-2 text-[10px] font-bold uppercase tracking-[0.15em] text-white shadow-lg backdrop-blur-md">
                    <span className="text-orange-400">
                      <CrownIcon />
                    </span>
                    <HomeText en="Private Collection" de="Private Auswahl" />
                  </div>

                  {/* DURATION */}
                  <div className="absolute right-4 top-4 rounded-full border border-white/30 bg-white/90 px-3.5 py-2 text-[10px] font-bold uppercase tracking-wider text-blue-950 shadow-lg backdrop-blur-md">
                    <HomeText en={tour.duration} de={tour.duration === "Full Day" ? "Ganztägig" : tour.duration === "Half Day" ? "Halbtägig" : tour.duration === "1–3 Hours" ? "1–3 Stunden" : tour.duration === "3 Hours" ? "3 Stunden" : tour.duration} it={italianTourValue(tour.duration)} pl={polishTourValue(tour.duration)} />
                  </div>

                  {/* IMAGE BOTTOM */}
                  <div className="absolute bottom-4 left-5 right-5 flex items-end justify-between gap-4">
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-orange-300">
                        <HomeText en="Exclusive Experience" de="Exklusives Erlebnis" />
                      </p>

                      <p className="mt-1 text-lg font-bold leading-tight text-white">
                        <HomeText en={tour.name} de={germanTourContent[tour.slug]?.name ?? tour.name} fr={localizedLuxuryTourContent.fr[tour.slug]?.name ?? tour.name} ro={localizedLuxuryTourContent.ro[tour.slug]?.name ?? tour.name} ru={localizedLuxuryTourContent.ru[tour.slug]?.name ?? tour.name} it={italianLuxuryTourContent[tour.slug]?.name ?? tour.name} pl={polishLuxuryText(tour.name)} />
                      </p>
                    </div>

                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white text-blue-950 shadow-lg transition duration-300 group-hover:bg-orange-500 group-hover:text-white">
                      <ArrowRightIcon />
                    </div>
                  </div>
                </div>
              </Link>

              {/* CONTENT */}
              <div className="flex flex-1 flex-col p-6">
                  <Link href={localizedHref(`/luxury-tours/${tour.slug}`)}>
                  <h3 className="mt-3 text-2xl font-semibold tracking-tight text-blue-950 transition duration-300 group-hover:text-orange-500">
                    <HomeText en={tour.name} de={germanTourContent[tour.slug]?.name ?? tour.name} fr={localizedLuxuryTourContent.fr[tour.slug]?.name ?? tour.name} ro={localizedLuxuryTourContent.ro[tour.slug]?.name ?? tour.name} ru={localizedLuxuryTourContent.ru[tour.slug]?.name ?? tour.name} it={italianLuxuryTourContent[tour.slug]?.name ?? tour.name} />
                  </h3>
                </Link>

                <p className="mt-3 text-sm leading-6 text-gray-600">
                  <HomeText en={tour.description} de={germanTourContent[tour.slug]?.description ?? tour.description} fr={localizedLuxuryTourContent.fr[tour.slug]?.description ?? tour.description} ro={localizedLuxuryTourContent.ro[tour.slug]?.description ?? tour.description} ru={localizedLuxuryTourContent.ru[tour.slug]?.description ?? tour.description} it={italianLuxuryTourContent[tour.slug]?.description ?? tour.description} pl={polishLuxuryText(tour.description)} />
                </p>

                {/* FEATURES */}
                <div className="mt-5 grid grid-cols-2 gap-2">
                  <div className="rounded-2xl border border-slate-100 bg-slate-50 px-3 py-3">
                    <div className="flex items-center gap-2">
                      <span className="text-blue-900">
                        <UsersIcon />
                      </span>

                      <div>
                        <p className="text-[9px] font-bold uppercase tracking-wider text-gray-400">
                          <HomeText en="Guests" de="Gäste" />
                        </p>

                        <p className="text-xs font-bold text-blue-950">
                          <HomeText en="From 2 Guests" de="Ab 2 Gästen" />
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="rounded-2xl border border-orange-100 bg-orange-50/50 px-3 py-3">
                    <div className="flex items-center gap-2">
                      <span className="text-orange-500">
                        <ShieldIcon />
                      </span>

                      <div>
                        <p className="text-[9px] font-bold uppercase tracking-wider text-gray-400">
                          <HomeText en="Service" de="Service" />
                        </p>

                        <p className="text-xs font-bold text-blue-950">
                          <HomeText en="Fully Private" de="Vollständig privat" />
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* PRICE */}
                <div className="mt-auto pt-6">
                  <div className="flex items-end justify-between border-t border-gray-100 pt-5">
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-gray-400">
                        <HomeText en="Starting From" de="Ab" />
                      </p>

                      <p className="mt-1 text-xs text-gray-500">
                        <HomeText en="Private experience" de="Privates Erlebnis" />
                      </p>
                    </div>

                    <div className="text-right">
                      <span className="text-3xl font-bold tracking-tight text-orange-500">
                        <CurrencyPrice amount={tour.price} />
                      </span>

                      <span className="ml-1 text-[10px] font-medium text-gray-400">
                        <HomeText
                          en={tour.slug === "quad-safari" ? "/ quad" : tour.slug === "buggy-safari" ? "/ buggy" : "/ experience"}
                          de={tour.slug === "quad-safari" ? "/ Quad" : tour.slug === "buggy-safari" ? "/ Buggy" : "/ Erlebnis"}\n                          pl={tour.slug === "quad-safari" ? "/ quad" : tour.slug === "buggy-safari" ? "/ buggy" : "/ atrakcja"}
                        />
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* ACTIONS */}
              <div className="grid grid-cols-2 gap-3 px-6 pb-6">
                <Link
                  href={localizedHref(`/luxury-tours/${tour.slug}`)}
                  className="rounded-xl border border-blue-950 py-3.5 text-center text-sm font-bold text-blue-950 transition duration-300 hover:bg-blue-950 hover:text-white"
                >
                  <HomeText en="Explore" de="Entdecken" />
                </Link>

                <Link
                  href={localizedHref(`/luxury-tours/${tour.slug}/book`)}
                  className="rounded-xl bg-orange-500 py-3.5 text-center text-sm font-bold text-white shadow-md shadow-orange-500/20 transition duration-300 hover:-translate-y-0.5 hover:bg-orange-600 hover:shadow-lg"
                >
                  <HomeText en="Reserve Now" de="Jetzt reservieren" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* PREMIUM MESSAGE */}
      <section className="mx-auto max-w-7xl px-6 pb-16 md:px-8 md:pb-24">
        <div className="relative overflow-hidden rounded-[32px] bg-blue-950 px-6 py-12 text-center text-white shadow-xl md:px-12 md:py-16">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-950 via-blue-950 to-blue-900" />

          <div className="absolute -left-24 -top-24 h-64 w-64 rounded-full bg-blue-700/20 blur-3xl" />

          <div className="absolute -bottom-32 -right-20 h-72 w-72 rounded-full bg-orange-500/10 blur-3xl" />

          <div className="relative mx-auto max-w-3xl">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-orange-400/30 bg-orange-400/10 text-orange-400">
              <CrownIcon />
            </div>

            <p className="mt-5 text-[10px] font-bold uppercase tracking-[0.3em] text-orange-400">
              <HomeText en="Made For Exceptional Journeys" de="Für außergewöhnliche Reisen geschaffen" />
            </p>

            <h2 className="mt-3 text-3xl font-semibold tracking-tight md:text-4xl">
              <HomeText en="Your Time in Egypt Deserves" de="Ihre Zeit in Ägypten verdient" />
              <span className="block text-orange-400">
                <HomeText en="Something Extraordinary" de="etwas Außergewöhnliches" />
              </span>
            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-blue-100 md:text-base">
              <HomeText
                en="Prefer complete flexibility or have a special request? Our private experiences can be tailored around your schedule and preferences."
                de="Sie wünschen sich maximale Flexibilität oder haben einen besonderen Wunsch? Unsere privaten Erlebnisse lassen sich individuell an Ihren Zeitplan und Ihre Vorlieben anpassen."
              />
            </p>

            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Link
                href={localizedHref("/luxury-tours/luxor")}
                className="rounded-xl bg-orange-500 px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-orange-500/20 transition duration-300 hover:-translate-y-0.5 hover:bg-orange-600 hover:shadow-xl"
              >
                <HomeText en="Explore Private Experiences" de="Private Erlebnisse entdecken" />
              </Link>

              <Link
                href={localizedHref("/contact")}
                className="rounded-xl border border-white/20 bg-white/10 px-7 py-3.5 text-sm font-bold text-white backdrop-blur-sm transition hover:bg-white hover:text-blue-950"
              >
                <HomeText en="Request a Tailored Experience" de="Individuelles Erlebnis anfragen" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}