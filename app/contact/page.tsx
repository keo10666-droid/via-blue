"use client";

import { FormEvent, useEffect, useState } from "react";
import HomeText from "@/app/components/HomeText";
import { russianHomeText } from "@/lib/russianHomeCopy";

function WhatsAppIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className="h-6 w-6"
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

function EmailIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className="h-6 w-6"
      aria-hidden="true"
    >
      <rect
        x="3.5"
        y="5"
        width="17"
        height="14"
        rx="2.5"
        stroke="currentColor"
        strokeWidth="1.7"
      />
      <path
        d="m5.5 7 6.5 5 6.5-5"
        stroke="currentColor"
        strokeWidth="1.7"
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
      className="h-6 w-6"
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

function FacebookIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className="h-6 w-6"
      aria-hidden="true"
    >
      <path d="M13.5 21v-8h2.7l.4-3h-3.1V8.1c0-.9.3-1.5 1.6-1.5h1.7V4a22 22 0 0 0-2.4-.1c-2.4 0-4 1.5-4 4.1V10H8v3h2.4v8h3.1Z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className="h-6 w-6"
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
      <circle
        cx="17.5"
        cy="6.7"
        r="1"
        fill="currentColor"
      />
    </svg>
  );
}

function TikTokIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className="h-6 w-6"
      aria-hidden="true"
    >
      <path
        d="M14.2 4c.2 1.7 1.1 3 2.7 3.8.7.3 1.4.5 2.1.5v3a8 8 0 0 1-4.8-1.6v5.7a5.1 5.1 0 1 1-4.4-5.1v3a2.1 2.1 0 1 0 1.3 2v-11.3h3.1Z"
        fill="currentColor"
      />
    </svg>
  );
}

function TripadvisorIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className="h-6 w-6"
      aria-hidden="true"
    >
      <circle
        cx="8"
        cy="13"
        r="3.2"
        stroke="currentColor"
        strokeWidth="1.7"
      />
      <circle
        cx="16"
        cy="13"
        r="3.2"
        stroke="currentColor"
        strokeWidth="1.7"
      />
      <path
        d="M4.8 9.5h14.4M12 9.5v6.2M9.8 9.5 12 6l2.2 3.5"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className="h-4 w-4"
      aria-hidden="true"
    >
      <path
        d="M5 12h13M13 6l6 6-6 6"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className="h-5 w-5"
      aria-hidden="true"
    >
      <path
        d="m5 12 4 4L19 6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [isGerman, setIsGerman] = useState(false);
  const [isFrench, setIsFrench] = useState(false);
  const [isRomanian, setIsRomanian] = useState(false);
  const [isRussian, setIsRussian] = useState(false);
  const [isItalian, setIsItalian] = useState(false);

  useEffect(() => {
    const syncLanguage = () => {
      try {
        const language = window.localStorage.getItem("via-blue-language");
        setIsGerman(language === "de");
        setIsFrench(language === "fr"); setIsRomanian(language === "ro"); setIsRussian(language === "ru"); setIsItalian(language === "it");
      } catch {
        setIsGerman(false);
        setIsFrench(false);
        setIsRussian(false);
        setIsItalian(false);
      }
    };

    syncLanguage();
    window.addEventListener("via-blue-language-change", syncLanguage);
    return () => window.removeEventListener("via-blue-language-change", syncLanguage);
  }, []);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isSending) return;

    setIsSending(true);
    setErrorMessage("");

    const form = event.currentTarget;
    const formData = new FormData(form);
    const payload = Object.fromEntries(formData.entries());

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = await response.json().catch(() => null);

      if (!response.ok || !result?.success) {
        throw new Error("CONTACT_SEND_ERROR");
      }

      setSubmitted(true);
      form.reset();
    } catch (error) {
      setErrorMessage(
        isFrench
          ? "Votre message n’a pas pu être envoyé. Veuillez réessayer ou nous contacter sur WhatsApp."
          : isRussian ? "Не удалось отправить сообщение. Попробуйте ещё раз или свяжитесь с нами через WhatsApp."
          : isItalian ? "Non è stato possibile inviare il messaggio. Riprova o contattaci su WhatsApp."
          : isGerman
            ? "Ihre Nachricht konnte nicht gesendet werden. Bitte versuchen Sie es erneut oder kontaktieren Sie uns über WhatsApp."
            : "We couldn't send your message. Please try again or contact us on WhatsApp.",
      );
    } finally {
      setIsSending(false);
    }
  }

  return (
    <main className="min-h-screen bg-[#f7f8fa] text-[#172033]">
      {/* Hero */}
      <section className="relative overflow-hidden bg-[#04142f]">
        <div className="absolute -right-24 -top-32 h-80 w-80 rounded-full bg-[#f59a23]/10 blur-3xl" />
        <div className="absolute -bottom-40 -left-24 h-96 w-96 rounded-full bg-blue-500/10 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-6 pb-20 pt-16 lg:px-8 lg:pb-24 lg:pt-20">
          <div className="max-w-3xl">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.06] px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-orange-300">
              <span className="h-1.5 w-1.5 rounded-full bg-orange-400" />
              <HomeText en="We are here to help" de="Wir sind für Sie da" />
            </div>

            <h1 className="text-4xl font-semibold tracking-[-0.03em] text-white sm:text-5xl lg:text-6xl">
              <HomeText en="Let&apos;s talk about" de="Sprechen wir über" ru="Давайте обсудим" />
              <span className="block text-orange-400"><HomeText en="your next journey" de="Ihre nächste Reise" /></span>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-7 text-slate-300 sm:text-lg">
              <HomeText en="Have a question about a tour, transfer or private experience? Get in touch with Via Blue and our team will be happy to help you plan your trip in Hurghada" de="Haben Sie Fragen zu einer Tour, einem Transfer oder einem privaten Erlebnis? Kontaktieren Sie Via Blue – unser Team hilft Ihnen gerne bei der Planung Ihrer Reise in Hurghada." />
            </p>
          </div>
        </div>
      </section>

      {/* Contact content */}
      <section className="mx-auto max-w-7xl px-6 py-14 lg:px-8 lg:py-20">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.35fr]">
          {/* Left side */}
          <div>
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#f59a23]">
                <HomeText en="Contact Via Blue" de="Kontaktieren Sie Via Blue" />
              </p>

              <h2 className="mt-3 text-3xl font-semibold tracking-[-0.025em] text-[#071d49] sm:text-4xl">
                <HomeText en="We&apos;re just a message away" de="Wir sind nur eine Nachricht entfernt" ru="Мы всегда на связи" />
              </h2>

              <p className="mt-4 max-w-lg text-[15px] leading-7 text-[#667085]">
                <HomeText en="Whether you need help choosing an excursion, arranging an airport transfer or simply have a question, feel free to contact us" de="Ob Sie Hilfe bei der Auswahl eines Ausflugs, bei einem Flughafentransfer oder einfach eine Antwort auf Ihre Frage benötigen – kontaktieren Sie uns gerne." />
              </p>
            </div>

            {/* Contact cards */}
            <div className="mt-8 space-y-4">
              <a
                href="https://wa.me/201505097193"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-4 rounded-2xl border border-[#e6e9ef] bg-white p-5 shadow-[0_10px_30px_rgba(7,29,73,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-[#f59a23]/40 hover:shadow-[0_16px_40px_rgba(7,29,73,0.08)]"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#fff5e7] text-[#f59a23] transition-colors group-hover:bg-[#f59a23] group-hover:text-white">
                  <WhatsAppIcon />
                </div>

                <div className="min-w-0 flex-1">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#98a2b3]">
                    WhatsApp
                  </p>

                  <p className="mt-1 font-semibold text-[#071d49]">
                    +20 150 509 7193
                  </p>

                  <p className="mt-0.5 text-sm text-[#667085]">
                    <HomeText en="Chat with us directly" de="Chatten Sie direkt mit uns" />
                  </p>
                </div>

                <ArrowIcon />
              </a>

              <a
                href="mailto:viabluetours@gmail.com"
                className="group flex items-center gap-4 rounded-2xl border border-[#e6e9ef] bg-white p-5 shadow-[0_10px_30px_rgba(7,29,73,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-[#f59a23]/40 hover:shadow-[0_16px_40px_rgba(7,29,73,0.08)]"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#fff5e7] text-[#f59a23] transition-colors group-hover:bg-[#f59a23] group-hover:text-white">
                  <EmailIcon />
                </div>

                <div className="min-w-0 flex-1">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#98a2b3]">
                    Email
                  </p>

                  <p className="mt-1 break-all font-semibold text-[#071d49]">
                    viabluetours@gmail.com
                  </p>

                  <p className="mt-0.5 text-sm text-[#667085]">
                    <HomeText en="Send us an email" de="Senden Sie uns eine E-Mail" />
                  </p>
                </div>

                <ArrowIcon />
              </a>

              <div className="flex items-center gap-4 rounded-2xl border border-[#e6e9ef] bg-white p-5 shadow-[0_10px_30px_rgba(7,29,73,0.04)]">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#fff5e7] text-[#f59a23]">
                  <LocationIcon />
                </div>

                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#98a2b3]">
                    Location
                  </p>

                  <p className="mt-1 font-semibold text-[#071d49]">
                    Hurghada, Red Sea, Egypt
                  </p>

                  <p className="mt-0.5 text-sm text-[#667085]">
                    <HomeText en="Serving Hurghada and the Red Sea" de="Wir sind in Hurghada und am Roten Meer für Sie da" />
                  </p>
                </div>
              </div>
            </div>

            {/* Social media */}
            <div className="mt-6">
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#f59a23]">
                <HomeText en="Connect with us" de="Verbinden Sie sich mit uns" />
              </p>

              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <a
                  href="https://www.facebook.com/share/1RwrmKAEmH/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-3 rounded-2xl border border-[#e6e9ef] bg-white p-4 shadow-[0_10px_30px_rgba(7,29,73,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-[#f59a23]/40 hover:shadow-[0_16px_40px_rgba(7,29,73,0.08)]"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#fff5e7] text-[#f59a23] transition-colors group-hover:bg-[#f59a23] group-hover:text-white">
                    <FacebookIcon />
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#98a2b3]">
                      Facebook
                    </p>

                    <p className="mt-1 font-semibold text-[#071d49]">
                      Via Blue
                    </p>
                  </div>

                  <ArrowIcon />
                </a>

                <a
                  href="https://www.instagram.com/viabluetours?stkn=MTY5czlwYXp1djJxNA=="
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-3 rounded-2xl border border-[#e6e9ef] bg-white p-4 shadow-[0_10px_30px_rgba(7,29,73,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-[#f59a23]/40 hover:shadow-[0_16px_40px_rgba(7,29,73,0.08)]"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#fff5e7] text-[#f59a23] transition-colors group-hover:bg-[#f59a23] group-hover:text-white">
                    <InstagramIcon />
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#98a2b3]">
                      Instagram
                    </p>

                    <p className="mt-1 font-semibold text-[#071d49]">
                      @viabluetours
                    </p>
                  </div>

                  <ArrowIcon />
                </a>

                <a
                  href="https://www.tiktok.com/@viabluetours?_r=1&_t=ZS-99ZcqaQn4QT"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-3 rounded-2xl border border-[#e6e9ef] bg-white p-4 shadow-[0_10px_30px_rgba(7,29,73,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-[#f59a23]/40 hover:shadow-[0_16px_40px_rgba(7,29,73,0.08)]"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#fff5e7] text-[#f59a23] transition-colors group-hover:bg-[#f59a23] group-hover:text-white">
                    <TikTokIcon />
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#98a2b3]">
                      TikTok
                    </p>

                    <p className="mt-1 font-semibold text-[#071d49]">
                      @viabluetours
                    </p>
                  </div>

                  <ArrowIcon />
                </a>

                <div className="flex items-center gap-3 rounded-2xl border border-[#e6e9ef] bg-white p-4 shadow-[0_10px_30px_rgba(7,29,73,0.04)]">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#fff5e7] text-[#f59a23]">
                    <TripadvisorIcon />
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#98a2b3]">
                      Tripadvisor
                    </p>

                    <p className="mt-1 font-semibold text-[#071d49]">
                      <HomeText en="Coming soon" de="Demnächst verfügbar" />
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Trust box */}
            <div className="mt-6 rounded-2xl bg-[#071d49] p-6 text-white">
              <p className="text-sm font-semibold">
                <HomeText en="Why contact Via Blue?" de="Warum Via Blue kontaktieren?" />
              </p>

              <div className="mt-4 space-y-3">
                <div className="flex items-center gap-3 text-sm text-slate-300">
                  <span className="text-orange-400">
                    <CheckIcon />
                  </span>
                  <HomeText en="Local team based in Hurghada" de="Lokales Team in Hurghada" />
                </div>

                <div className="flex items-center gap-3 text-sm text-slate-300">
                  <span className="text-orange-400">
                    <CheckIcon />
                  </span>
                  <HomeText en="Professional tours and transfers" de="Professionelle Touren und Transfers" />
                </div>

                <div className="flex items-center gap-3 text-sm text-slate-300">
                  <span className="text-orange-400">
                    <CheckIcon />
                  </span>
                  <HomeText en="Personal assistance before your trip" de="Persönliche Unterstützung vor Ihrer Reise" />
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="rounded-[28px] border border-[#e6e9ef] bg-white p-6 shadow-[0_20px_60px_rgba(7,29,73,0.07)] sm:p-8 lg:p-10">
            {!submitted ? (
              <>
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#f59a23]">
                    <HomeText en="Send a message" de="Nachricht senden" />
                  </p>

                  <h2 className="mt-2 text-2xl font-semibold tracking-[-0.02em] text-[#071d49] sm:text-3xl">
                    <HomeText en="How can we help?" de="Wie können wir Ihnen helfen?" />
                  </h2>

                  <p className="mt-3 text-sm leading-6 text-[#667085]">
                    <HomeText en="Fill in the form below and our team will get back to you" de="Füllen Sie das Formular aus. Unser Team wird sich bei Ihnen melden." />
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="mt-8 space-y-5">
                  <div className="absolute -left-[9999px]" aria-hidden="true">
                    <label htmlFor="website"><HomeText en="Leave this field empty" de="Dieses Feld leer lassen" /></label>
                    <input
                      id="website"
                      name="website"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                    />
                  </div>
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="name"
                        className="mb-2 block text-sm font-medium text-[#172033]"
                      >
                        <HomeText en="Full Name" de="Vollständiger Name" />
                      </label>

                      <input
                        id="name"
                        name="name"
                        type="text"
                        required
                        placeholder={isGerman ? "Ihr vollständiger Name" : isFrench ? "Votre nom complet" : isRomanian ? "Numele tău complet" : isRussian ? "Ваше полное имя" : isItalian ? "Nome e cognome" : "Your full name"}
                        className="h-12 w-full rounded-xl border border-[#dfe3ea] bg-[#fbfcfd] px-4 text-sm text-[#172033] outline-none transition placeholder:text-[#98a2b3] focus:border-[#f59a23] focus:bg-white focus:ring-4 focus:ring-[#f59a23]/10"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="email"
                        className="mb-2 block text-sm font-medium text-[#172033]"
                      >
                        <HomeText en="Email Address" de="E-Mail-Adresse" />
                      </label>

                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        placeholder={isGerman ? "ihre@email.de" : isFrench ? "vous@exemple.fr" : isRomanian ? "nume@exemplu.ro" : isRussian ? "ваш@email.com" : isItalian ? "tuo@email.com" : "you@example.com"}
                        className="h-12 w-full rounded-xl border border-[#dfe3ea] bg-[#fbfcfd] px-4 text-sm text-[#172033] outline-none transition placeholder:text-[#98a2b3] focus:border-[#f59a23] focus:bg-white focus:ring-4 focus:ring-[#f59a23]/10"
                      />
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="whatsapp"
                        className="mb-2 block text-sm font-medium text-[#172033]"
                      >
                        <HomeText en="WhatsApp Number" de="WhatsApp-Nummer" />
                      </label>

                      <input
                        id="whatsapp"
                        name="whatsapp"
                        type="tel"
                        placeholder="+20 ..."
                        className="h-12 w-full rounded-xl border border-[#dfe3ea] bg-[#fbfcfd] px-4 text-sm text-[#172033] outline-none transition placeholder:text-[#98a2b3] focus:border-[#f59a23] focus:bg-white focus:ring-4 focus:ring-[#f59a23]/10"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="subject"
                        className="mb-2 block text-sm font-medium text-[#172033]"
                      >
                        <HomeText en="Subject" de="Betreff" />
                      </label>

                      <input
                        id="subject"
                        name="subject"
                        type="text"
                        placeholder={isGerman ? "Betreff Ihrer Nachricht" : isFrench ? "Objet de votre message" : isRomanian ? "Subiectul mesajului" : isRussian ? "Тема сообщения" : isItalian ? "Oggetto del messaggio" : "Message subject"}
                        className="h-12 w-full rounded-xl border border-[#dfe3ea] bg-[#fbfcfd] px-4 text-sm text-[#172033] outline-none transition placeholder:text-[#98a2b3] focus:border-[#f59a23] focus:bg-white focus:ring-4 focus:ring-[#f59a23]/10"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="mb-2 block text-sm font-medium text-[#172033]"
                    >
                      <HomeText en="Message" de="Nachricht" />
                    </label>

                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={7}
                      placeholder={isGerman ? "Wie können wir Ihnen helfen?" : isFrench ? "Comment pouvons-nous vous aider ?" : isRomanian ? "Cum te putem ajuta?" : isRussian ? "Чем мы можем вам помочь?" : isItalian ? "Come possiamo aiutarti?" : "How can we help you?"}
                      className="w-full resize-none rounded-xl border border-[#dfe3ea] bg-[#fbfcfd] px-4 py-3 text-sm leading-6 text-[#172033] outline-none transition placeholder:text-[#98a2b3] focus:border-[#f59a23] focus:bg-white focus:ring-4 focus:ring-[#f59a23]/10"
                    />
                  </div>

                  {errorMessage ? (
                    <p
                      role="alert"
                      className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm leading-6 text-red-700"
                    >
                      {errorMessage}
                    </p>
                  ) : null}

                  <button
                    type="submit"
                    disabled={isSending}
                    className="group flex h-13 w-full items-center justify-center gap-3 rounded-xl bg-[#071d49] px-6 text-sm font-semibold text-white shadow-lg shadow-[#071d49]/15 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#04142f] hover:shadow-xl hover:shadow-[#071d49]/20 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {isSending ? <HomeText en="Sending..." de="Wird gesendet..." /> : <HomeText en="Send Message" de="Nachricht senden" />}
                    {!isSending ? <ArrowIcon /> : null}
                  </button>

                  <p className="text-center text-xs leading-5 text-[#98a2b3]">
                    <HomeText en="We&apos;ll use your details only to respond to your enquiry" de="Wir verwenden Ihre Angaben ausschließlich zur Beantwortung Ihrer Anfrage." ru="Ваши данные будут использованы только для ответа на ваш запрос." />
                  </p>
                </form>
              </>
            ) : (
              <div className="flex min-h-[520px] flex-col items-center justify-center text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#fff5e7] text-[#f59a23]">
                  <CheckIcon />
                </div>

                <h2 className="mt-6 text-3xl font-semibold tracking-[-0.02em] text-[#071d49]">
                  <HomeText en="Message received" de="Nachricht erhalten" />
                </h2>

                <p className="mt-4 max-w-md text-[15px] leading-7 text-[#667085]">
                  <HomeText en="Thank you for contacting Via Blue. Your message has been received and our team will get back to you as soon as possible" de="Vielen Dank für Ihre Nachricht an Via Blue. Wir haben Ihre Nachricht erhalten und unser Team meldet sich so bald wie möglich bei Ihnen." />
                </p>

                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-8 inline-flex items-center gap-2 rounded-xl border border-[#e6e9ef] px-5 py-3 text-sm font-semibold text-[#071d49] transition hover:border-[#f59a23] hover:text-[#f59a23]"
                >
                  <HomeText en="Send another message" de="Eine weitere Nachricht senden" />
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="mx-auto max-w-7xl px-6 pb-16 lg:px-8 lg:pb-20">
        <div className="relative overflow-hidden rounded-[28px] bg-[#071d49] px-7 py-10 sm:px-10 lg:px-12">
          <div className="absolute -right-20 -top-24 h-64 w-64 rounded-full bg-[#f59a23]/10 blur-3xl" />

          <div className="relative flex flex-col gap-7 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-orange-300">
                <HomeText en="Prefer WhatsApp?" de="Lieber WhatsApp?" />
              </p>

              <h2 className="mt-2 text-2xl font-semibold tracking-[-0.02em] text-white sm:text-3xl">
                <HomeText en="Talk to our team directly" de="Sprechen Sie direkt mit unserem Team" />
              </h2>

              <p className="mt-3 text-sm leading-6 text-slate-300">
                <HomeText en="For quick questions and bookings, WhatsApp is the fastest way to reach us" de="Für schnelle Fragen und Buchungen erreichen Sie uns am besten über WhatsApp." />
              </p>
            </div>

            <a
              href="https://wa.me/201505097193"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center justify-center gap-3 rounded-xl bg-[#f59a23] px-6 py-3.5 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#df8413] hover:shadow-lg hover:shadow-[#f59a23]/20"
            >
              <WhatsAppIcon />
              <HomeText en="Chat on WhatsApp" de="Auf WhatsApp chatten" />
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}