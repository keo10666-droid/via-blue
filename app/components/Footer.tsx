"use client";

import Link from "next/link";
import { useSiteLocale } from "./LocaleProvider";

function WhatsAppIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className="h-5 w-5"
      aria-hidden="true"
    >
      <path
        d="M20 11.5a8.3 8.3 0 0 1-12.55 7.13L4 20l1.42-3.27A8.3 8.3 0 1 1 20 11.5Z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M8.8 8.3c.2-.25.42-.26.7-.26h.3c.2 0 .34.08.43.3l.62 1.45c.1.23.08.4-.08.58l-.48.55c-.12.14-.13.28-.04.44.32.58.76 1.08 1.28 1.48.4.3.84.54 1.3.72.17.07.3.04.4-.08l.56-.68c.14-.17.3-.2.52-.1l1.38.65c.22.1.32.25.3.48-.03.35-.16.68-.38.95-.32.4-.8.62-1.32.62-.46 0-1.12-.2-1.95-.58-1.05-.49-1.98-1.16-2.75-1.98-.72-.77-1.3-1.66-1.7-2.64-.22-.56-.34-1.02-.34-1.38 0-.48.2-.92.55-1.25Z"
        fill="currentColor"
      />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className="h-5 w-5"
      aria-hidden="true"
    >
      <path
        d="M13.5 20v-7h2.35l.35-2.73H13.5V8.53c0-.79.22-1.33 1.36-1.33h1.46V4.76c-.25-.03-1.1-.1-2.1-.1-2.08 0-3.5 1.27-3.5 3.6v2.01H8.37V13h2.35v7h2.78Z"
        fill="currentColor"
      />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className="h-5 w-5"
      aria-hidden="true"
    >
      <rect
        x="3.5"
        y="3.5"
        width="17"
        height="17"
        rx="5"
        stroke="currentColor"
        strokeWidth="1.7"
      />
      <circle
        cx="12"
        cy="12"
        r="4"
        stroke="currentColor"
        strokeWidth="1.7"
      />
      <circle cx="17.5" cy="6.7" r="1" fill="currentColor" />
    </svg>
  );
}

function TikTokIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className="h-5 w-5"
      aria-hidden="true"
    >
      <path
        d="M14.5 4v10.2a4.3 4.3 0 1 1-3.1-4.12"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M14.5 4c.55 2.1 1.75 3.4 4 3.75"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

function GmailIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className="h-5 w-5"
      aria-hidden="true"
    >
      <path
        d="M4 6.5 12 12l8-5.5"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M4 18V7.2c0-.66.74-1.04 1.27-.65L12 11.2l6.73-4.65c.53-.39 1.27-.01 1.27.65V18"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function LocationIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className="h-5 w-5"
      aria-hidden="true"
    >
      <path
        d="M20 10.2c0 5.1-8 10.3-8 10.3S4 15.3 4 10.2a8 8 0 1 1 16 0Z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle
        cx="12"
        cy="10"
        r="2.5"
        stroke="currentColor"
        strokeWidth="1.7"
      />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
      aria-hidden="true"
    >
      <path
        d="M5 12h13M13 6l6 6-6 6"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function TripadvisorIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className="h-5 w-5"
      aria-hidden="true"
    >
      <path
        d="M3.5 10.5C5.4 7.8 8.2 6.3 12 6.3s6.6 1.5 8.5 4.2"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
      <circle
        cx="7.8"
        cy="13"
        r="3.1"
        stroke="currentColor"
        strokeWidth="1.7"
      />
      <circle
        cx="16.2"
        cy="13"
        r="3.1"
        stroke="currentColor"
        strokeWidth="1.7"
      />
      <circle
        cx="7.8"
        cy="13"
        r="1"
        fill="currentColor"
      />
      <circle
        cx="16.2"
        cy="13"
        r="1"
        fill="currentColor"
      />
      <path
        d="M10.9 13h2.2"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
      <path
        d="M12 6.3V4.5"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function Footer() {
  const { locale } = useSiteLocale();
  const localizedHref = (path: string) => locale === "en" ? path : `/${locale}${path === "/" ? "" : path}`;
  const { locale: language } = useSiteLocale();



  const text = language === "pl"
    ? { intro: "Twoje doświadczenie nad Morzem Czerwonym", headline: "Odkryj Hurghadę w wyjątkowy sposób", description: "Niezapomniane wycieczki, rejsy, snorkeling i prywatne transfery w Hurghadzie", exploreEgypt: "Odkryj Egipt", follow: "Obserwuj Via Blue", reputation: "Opinie podróżnych", comingSoon: "Wkrótce", quickLinks: "Szybkie linki", home: "Strona główna", tours: "Wycieczki", airportTransfers: "Transfery lotniskowe", contact: "Kontakt", experiences: "Popularne atrakcje", privateTransfer: "Transfer prywatny", luxuryTours: "Wycieczki luksusowe", contactUs: "Skontaktuj się z nami", location: "Lokalizacja", email: "E-mail", closing: "Twoja podróż zaczyna się nad Morzem Czerwonym", privacy: "Polityka prywatności", terms: "Warunki korzystania", rights: "Wszelkie prawa zastrzeżone" }
    : language === "it"
    ? { intro: "La tua esperienza sul Mar Rosso", headline: "Scopri Hurghada in modo speciale", description: "Escursioni indimenticabili, gite in barca, snorkeling e trasferimenti privati a Hurghada", exploreEgypt: "Scopri l'Egitto", follow: "Segui Via Blue", reputation: "Recensioni dei viaggiatori", comingSoon: "Prossimamente", quickLinks: "Link rapidi", home: "Home", tours: "Escursioni", airportTransfers: "Trasferimenti aeroportuali", contact: "Contatti", experiences: "Esperienze popolari", privateTransfer: "Trasferimento privato", luxuryTours: "Tour di lusso", contactUs: "Contattaci", location: "Posizione", email: "Email", closing: "Il tuo viaggio inizia sul Mar Rosso", privacy: "Informativa sulla privacy", terms: "Termini e condizioni", rights: "Tutti i diritti riservati" }
    : language === "ru"
    ? { intro: "Ваш отдых на Красном море", headline: "Откройте Хургаду по-новому", description: "Незабываемые экскурсии, морские прогулки, снорклинг и индивидуальные трансферы в Хургаде", exploreEgypt: "Откройте Египет", follow: "Подписывайтесь на Via Blue", reputation: "Отзывы путешественников", comingSoon: "Скоро", quickLinks: "Быстрые ссылки", home: "Главная", tours: "Экскурсии", airportTransfers: "Трансфер из аэропорта", contact: "Контакты", experiences: "Популярные впечатления", privateTransfer: "Индивидуальный трансфер", luxuryTours: "VIP-туры", contactUs: "Связаться с нами", location: "Местоположение", email: "Электронная почта", closing: "Ваше путешествие начинается на Красном море", privacy: "Политика конфиденциальности", terms: "Условия использования", rights: "Все права защищены" }
    : language === "ro"
    ? { intro: "Experiența ta la Marea Roșie", headline: "Descoperă Hurghada într-un mod special", description: "Descoperă excursii de neuitat, plimbări cu barca, aventuri de snorkeling și transferuri private în Hurghada", exploreEgypt: "Descoperă Egiptul", follow: "Urmărește Via Blue", reputation: "Păreri ale călătorilor", comingSoon: "În curând", quickLinks: "Linkuri rapide", home: "Acasă", tours: "Excursii", airportTransfers: "Transferuri de la aeroport", contact: "Contact", experiences: "Experiențe populare", privateTransfer: "Transfer privat", luxuryTours: "Excursii VIP", contactUs: "Contactează-ne", location: "Locație", email: "E-mail", closing: "Călătoria ta începe la Marea Roșie", privacy: "Politica de confidențialitate", terms: "Termeni și condiții", rights: "Toate drepturile rezervate" }
    : language === "fr"
    ? {
        intro: "Votre expérience en mer Rouge",
        headline: "Découvrez Hurghada autrement",
        description: "Découvrez des excursions inoubliables, des sorties en bateau, des aventures de snorkeling et des transferts privés à Hurghada",
        exploreEgypt: "Découvrez l’Égypte",
        follow: "Suivez Via Blue",
        reputation: "Avis de voyageurs",
        comingSoon: "Bientôt disponible",
        quickLinks: "Liens rapides",
        home: "Accueil",
        tours: "Excursions",
        airportTransfers: "Transferts aéroport",
        contact: "Contact",
        experiences: "Expériences populaires",
        privateTransfer: "Transfert privé",
        luxuryTours: "Excursions VIP",
        contactUs: "Contactez-nous",
        location: "Adresse",
        email: "E-mail",
        closing: "Votre voyage commence au bord de la mer Rouge",
        privacy: "Politique de confidentialité",
        terms: "Conditions générales",
        rights: "Tous droits réservés",
      }
    : language === "de"
    ? {
        intro: "Dein Erlebnis am Roten Meer",
        headline: "Entdecke Hurghada auf besondere Weise",
        description: "Entdecke unvergessliche Ausflüge, Bootstouren, Schnorchelabenteuer und private Transfers in Hurghada",
        exploreEgypt: "Ägypten entdecken",
        follow: "Folge Via Blue",
        reputation: "Reisebewertungen",
        comingSoon: "Demnächst verfügbar",
        quickLinks: "Schnellzugriff",
        home: "Startseite",
        tours: "Ausflüge",
        airportTransfers: "Flughafentransfers",
        contact: "Kontakt",
        experiences: "Beliebte Erlebnisse",
        privateTransfer: "Privater Transfer",
        luxuryTours: "Luxus-Ausflüge",
        contactUs: "Kontaktiere uns",
        location: "Standort",
        email: "E-Mail",
        closing: "Deine Reise beginnt am Roten Meer",
        privacy: "Datenschutzerklärung",
        terms: "Allgemeine Geschäftsbedingungen",
        rights: "Alle Rechte vorbehalten",
      }
    : {
        intro: "Your Red Sea Experience",
        headline: "Discover Hurghada beyond the ordinary",
        description: "Discover unforgettable tours, boat trips, snorkeling adventures and private transfers in Hurghada",
        exploreEgypt: "Explore Egypt",
        follow: "Follow Via Blue",
        reputation: "Travel reputation",
        comingSoon: "Coming soon",
        quickLinks: "Quick Links",
        home: "Home",
        tours: "Tours",
        airportTransfers: "Airport Transfers",
        contact: "Contact",
        experiences: "Popular Experiences",
        privateTransfer: "Private Transfer",
        luxuryTours: "Luxury Tours",
        contactUs: "Contact Us",
        location: "Location",
        email: "Email",
        closing: "Your journey starts by the Red Sea",
        privacy: "Privacy Policy",
        terms: "Terms & Conditions",
        rights: "All rights reserved",
      };

  return (
    <footer className="relative overflow-hidden bg-[#03112a] text-white">
      {/* Premium background atmosphere */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_15%_20%,rgba(37,99,235,0.14),transparent_32%),radial-gradient(circle_at_85%_15%,rgba(14,165,233,0.08),transparent_28%),radial-gradient(circle_at_70%_90%,rgba(249,115,22,0.09),transparent_30%)]"
        aria-hidden="true"
      />

      <div
        className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-cyan-400/[0.04] blur-3xl"
        aria-hidden="true"
      />

      <div
        className="pointer-events-none absolute -right-40 bottom-0 h-[28rem] w-[28rem] rounded-full bg-orange-500/[0.05] blur-3xl"
        aria-hidden="true"
      />

      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-6 py-20 lg:px-8">
        {/* Premium Brand Intro */}
        <div className="mb-16 grid gap-10 border-b border-white/[0.08] pb-14 lg:grid-cols-[1.4fr_0.6fr] lg:items-end">
          <div>
            <Link
              href={localizedHref("/")}
              className="inline-flex items-center transition-all duration-300 hover:opacity-90"
            >
              <img
                src="/logo/logo.svg"
                alt="Via Blue"
                width={48}
                height={48}
                className="h-12 w-auto"
              />
            </Link>

            <div className="mt-7 max-w-2xl">
              <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.28em] text-orange-400">
                {text.intro}
              </p>

              <h2 className="max-w-xl text-2xl font-semibold leading-tight tracking-[-0.025em] text-white sm:text-3xl">
                {text.headline}
              </h2>

              <p className="mt-5 max-w-xl text-[15px] leading-7 text-slate-400">
                {text.description}
              </p>
            </div>
          </div>

          <div className="lg:justify-self-end">
            <div className="rounded-2xl border border-white/[0.08] bg-white/[0.035] px-5 py-4 backdrop-blur-xl">
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-500">
                {text.exploreEgypt}
              </p>

              <p className="mt-2 text-sm font-medium text-slate-200">
                {language === "it" ? "Escursioni • Mare • Deserto • Trasferimenti" : language === "ru" ? "Экскурсии • Море • Пустыня • Трансферы" : language === "ro" ? "Excursii • Mare • Deșert • Transferuri" : language === "fr" ? "Excursions • Mer • Désert • Transferts" : language === "de" ? "Ausflüge • Meer • Wüste • Transfers" : language === "pl" ? "Wycieczki • Morze • Pustynia • Transfery" : "Tours • Sea • Desert • Transfers"}
              </p>
            </div>
          </div>
        </div>

        {/* Main Footer */}
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.35fr_0.8fr_1fr_1.1fr]">
          {/* Brand */}
          <div>
            {/* Social */}
            <div>
              <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.22em] text-slate-500">
                {text.follow}
              </p>

              <div className="flex flex-wrap items-center gap-3">
                {/* WhatsApp */}
                <a
                  href="https://wa.me/201505097193"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp"
                  className="group flex h-11 w-11 items-center justify-center rounded-full border border-white/[0.08] bg-white/[0.045] text-slate-300 shadow-xl shadow-black/20 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-green-400/40 hover:bg-green-500 hover:text-white hover:shadow-green-500/20"
                >
                  <WhatsAppIcon />
                </a>

                {/* Facebook */}
                <a
                  href="https://www.facebook.com/share/1RwrmKAEmH/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="group flex h-11 w-11 items-center justify-center rounded-full border border-white/[0.08] bg-white/[0.045] text-slate-300 shadow-xl shadow-black/20 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-blue-400/40 hover:bg-blue-600 hover:text-white hover:shadow-blue-500/20"
                >
                  <FacebookIcon />
                </a>

                {/* Instagram */}
                <a
                  href="https://www.instagram.com/viabluetours?stkn=MTY5czlwYXp1djJxNA=="
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="group flex h-11 w-11 items-center justify-center rounded-full border border-white/[0.08] bg-white/[0.045] text-slate-300 shadow-xl shadow-black/20 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-pink-400/40 hover:bg-pink-500 hover:text-white hover:shadow-pink-500/20"
                >
                  <InstagramIcon />
                </a>

                {/* TikTok */}
                <a
                  href="https://www.tiktok.com/@viabluetours?_r=1&_t=ZS-99ZcqaQn4QT"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="TikTok"
                  className="group flex h-11 w-11 items-center justify-center rounded-full border border-white/[0.08] bg-white/[0.045] text-slate-300 shadow-xl shadow-black/20 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-white/30 hover:bg-black hover:text-white hover:shadow-white/10"
                >
                  <TikTokIcon />
                </a>

                {/* Gmail */}
                <a
                  href="mailto:viabluetours@gmail.com"
                  aria-label={language === "it" ? "Email" : language === "ru" ? "Электронная почта" : language === "ro" ? "E-mail" : language === "fr" ? "E-mail" : language === "de" ? "E-Mail" : language === "pl" ? "E-mail" : "Email"}
                  className="group flex h-11 w-11 items-center justify-center rounded-full border border-white/[0.08] bg-white/[0.045] text-slate-300 shadow-xl shadow-black/20 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-red-400/40 hover:bg-red-500 hover:text-white hover:shadow-red-500/20"
                >
                  <GmailIcon />
                </a>
              </div>
            </div>

            {/* Tripadvisor */}
            <div className="mt-9">
              <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-500">
                {text.reputation}
              </p>

              <div className="group relative inline-flex items-center gap-3 overflow-hidden rounded-2xl border border-emerald-400/15 bg-gradient-to-br from-emerald-400/[0.08] via-white/[0.035] to-transparent px-4 py-3 shadow-xl shadow-black/20 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-emerald-400/30">
                <div
                  className="pointer-events-none absolute -right-6 -top-8 h-20 w-20 rounded-full bg-emerald-400/10 blur-2xl"
                  aria-hidden="true"
                />

                <span className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-emerald-400/20 bg-emerald-500/10 text-emerald-400 shadow-inner shadow-emerald-400/10 transition-all duration-300 group-hover:border-emerald-400/40 group-hover:bg-emerald-500/15">
                  <TripadvisorIcon />
                </span>

                <span className="relative">
                  <span className="flex items-center gap-2 font-semibold text-white">
                    Tripadvisor
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.7)]" />
                  </span>

                  <span className="mt-0.5 block text-xs text-slate-500">
                    {text.comingSoon}
                  </span>
                </span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-400">
              {text.quickLinks}
            </h3>

            <ul className="mt-7 space-y-4">
              <li>
                <Link
                  href={localizedHref("/")}
                  className="group flex items-center gap-2 text-[15px] text-slate-300 transition-all duration-300 hover:translate-x-1 hover:text-orange-400"
                >
                  <span>{text.home}</span>
                  <ArrowIcon />
                </Link>
              </li>

              <li>
                <Link
                  href={localizedHref("/tours")}
                  className="group flex items-center gap-2 text-[15px] text-slate-300 transition-all duration-300 hover:translate-x-1 hover:text-orange-400"
                >
                  <span>{text.tours}</span>
                  <ArrowIcon />
                </Link>
              </li>

              <li>
                <Link
                  href={localizedHref("/things-to-do-in-hurghada")}
                  className="group flex items-center gap-2 text-[15px] text-slate-300 transition-all duration-300 hover:translate-x-1 hover:text-orange-400"
                >
                  <span>{language === "it" ? "Cosa fare a Hurghada" : language === "ru" ? "Путеводитель по Хургаде" : language === "ro" ? "Ghid Hurghada" : language === "fr" ? "Guide de Hurghada" : language === "de" ? "Hurghada-Reiseführer" : language === "pl" ? "Przewodnik po Hurghadzie" : "Things to Do in Hurghada"}</span>
                  <ArrowIcon />
                </Link>
              </li>

              <li>
                <Link
                  href={localizedHref("/transfers")}
                  className="group flex items-center gap-2 text-[15px] text-slate-300 transition-all duration-300 hover:translate-x-1 hover:text-orange-400"
                >
                  <span>{text.airportTransfers}</span>
                  <ArrowIcon />
                </Link>
              </li>

              <li>
                <Link
                  href={localizedHref("/booking-terms")}
                  className="group flex items-center gap-2 text-[15px] text-slate-300 transition-all duration-300 hover:translate-x-1 hover:text-orange-400"
                >
                  <span>{text.terms}</span>
                  <ArrowIcon />
                </Link>
              </li>

              <li>
                <Link
                  href={localizedHref("/contact")}
                  className="group flex items-center gap-2 text-[15px] text-slate-300 transition-all duration-300 hover:translate-x-1 hover:text-orange-400"
                >
                  <span>{text.contactUs}</span>
                  <ArrowIcon />
                </Link>
              </li>
            </ul>
          </div>

          {/* Experiences */}
          <div>
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-400">
              {text.experiences}
            </h3>

            <ul className="mt-7 space-y-4">
              <li>
                <Link
                  href={localizedHref("/transfers")}
                  className="group flex items-center gap-2 text-[15px] text-slate-300 transition-all duration-300 hover:translate-x-1 hover:text-orange-400"
                >
                  <span>{text.privateTransfer}</span>
                  <ArrowIcon />
                </Link>
              </li>

              <li>
                <Link
                  href={localizedHref("/luxury-tours")}
                  className="group flex items-center gap-2 text-[15px] text-slate-300 transition-all duration-300 hover:translate-x-1 hover:text-orange-400"
                >
                  <span>{text.luxuryTours}</span>
                  <ArrowIcon />
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-400">
              {text.contactUs}
            </h3>

            <div className="mt-7 space-y-3">
              {/* Location Card */}
              <div className="group rounded-2xl border border-white/[0.08] bg-gradient-to-br from-white/[0.055] to-white/[0.02] p-4 shadow-xl shadow-black/20 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-orange-400/20 hover:bg-white/[0.07]">
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-orange-400/20 bg-orange-500/10 text-orange-400 transition-all duration-300 group-hover:bg-orange-500 group-hover:text-white">
                    <LocationIcon />
                  </div>

                  <div className="min-w-0">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-500">
                      {text.location}
                    </p>

                    <p className="mt-1 text-sm font-medium leading-6 text-white">
                      Hurghada, Red Sea, Egypt
                    </p>
                  </div>
                </div>
              </div>

              {/* WhatsApp Card */}
              <a
                href="https://wa.me/201505097193"
                target="_blank"
                rel="noopener noreferrer"
                className="group block rounded-2xl border border-white/[0.08] bg-gradient-to-br from-white/[0.055] to-white/[0.02] p-4 shadow-xl shadow-black/20 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-green-400/20 hover:bg-green-500/[0.08]"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-green-400/20 bg-green-500/10 text-green-400 transition-all duration-300 group-hover:bg-green-500 group-hover:text-white">
                    <WhatsAppIcon />
                  </div>

                  <div className="min-w-0">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-500">
                      WhatsApp
                    </p>

                    <p className="mt-1 text-sm font-semibold text-white transition group-hover:text-green-400">
                      +20 150 509 7193
                    </p>
                  </div>

                  <ArrowIcon />
                </div>
              </a>

              {/* Gmail Card */}
              <a
                href="mailto:viabluetours@gmail.com"
                className="group block rounded-2xl border border-white/[0.08] bg-gradient-to-br from-white/[0.055] to-white/[0.02] p-4 shadow-xl shadow-black/20 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-red-400/20 hover:bg-red-500/[0.07]"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-red-400/20 bg-red-500/10 text-red-400 transition-all duration-300 group-hover:bg-red-500 group-hover:text-white">
                    <GmailIcon />
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-500">
                      Email
                    </p>

                    <p className="mt-1 whitespace-nowrap text-[13px] font-semibold tracking-[-0.01em] text-white transition group-hover:text-red-400">
                      viabluetours@gmail.com
                    </p>
                  </div>
                </div>
              </a>
            </div>
          </div>
        </div>

        {/* Premium Closing Section */}
        <div className="mt-16 overflow-hidden rounded-3xl border border-white/[0.07] bg-gradient-to-r from-white/[0.045] via-white/[0.025] to-orange-500/[0.045] px-6 py-7 shadow-2xl shadow-black/20 backdrop-blur-xl sm:px-8">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-orange-400">
                Via Blue
              </p>

              <p className="mt-2 text-sm font-medium text-slate-200">
                {text.closing}
              </p>
            </div>

            <div className="h-px flex-1 bg-gradient-to-r from-white/[0.08] via-white/[0.04] to-transparent md:mx-8" />

          </div>
        </div>

        {/* Bottom */}
        <div className="flex flex-col gap-3 pt-7 text-xs text-slate-600 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} Via Blue {text.rights}
          </p>

          <p>
            Hurghada • Red Sea • Egypt
          </p>
        </div>
      </div>
    </footer>
  );
}