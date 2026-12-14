"use client";

import Link from "next/link";
import { useEffect, useMemo, useState, type ReactNode } from "react";
import { useSiteLocale } from "./LocaleProvider";

import { supabase } from "@/lib/supabase";
import HomeText from "@/app/components/HomeText";
import { frenchHomeText } from "@/lib/frenchHomeCopy";
import { frenchTourValue } from "@/lib/frenchTourCopy";
import { romanianHomeText } from "@/lib/romanianHomeCopy";
import { romanianTourValue } from "@/lib/romanianTourCopy";
import { russianHomeText } from "@/lib/russianHomeCopy";
import { russianTourValue } from "@/lib/russianTourCopy";
import { italianHomeText } from "@/lib/italianHomeCopy";
import { italianTourValue } from "@/lib/italianTourCopy";
import { polishHomeText } from "@/lib/polishHomeCopy";
import { polishTourValue } from "@/lib/polishTourCopy";
import { useCurrency } from "@/app/components/CurrencyProvider";

type BookingFormProps = {
  tourName: string;
  adultPrice: number;
  infantPrice?: number;
  tourType: string;
  included: string[];
};

const nationalities = [
  "Egyptian",
  "German",
  "British",
  "French",
  "Italian",
  "Polish",
  "Dutch",
  "Belgian",
  "Swiss",
  "Austrian",
  "Russian",
  "Ukrainian",
  "Spanish",
  "Portuguese",
  "Turkish",
  "American",
  "Canadian",
  "Brazilian",
  "Australian",
  "Swedish",
  "Norwegian",
  "Danish",
  "Finnish",
  "Czech",
  "Slovak",
  "Romanian",
  "Hungarian",
  "Serbian",
  "Croatian",
  "Slovenian",
  "Irish",
  "Greek",
  "Saudi",
  "Emirati",
  "Kuwaiti",
  "Qatari",
  "Bahraini",
  "Omani",
  "Jordanian",
  "Lebanese",
  "Moroccan",
  "Algerian",
  "Tunisian",
  "Libyan",
  "South African",
  "Indian",
  "Pakistani",
  "Chinese",
  "Japanese",
  "Korean",
];

const countryCodes = [
  { name: "Egypt", dialCode: "+20", iso: "eg" },
  { name: "Germany", dialCode: "+49", iso: "de" },
  { name: "United Kingdom", dialCode: "+44", iso: "gb" },
  { name: "France", dialCode: "+33", iso: "fr" },
  { name: "Italy", dialCode: "+39", iso: "it" },
  { name: "Poland", dialCode: "+48", iso: "pl" },
  { name: "Netherlands", dialCode: "+31", iso: "nl" },
  { name: "Belgium", dialCode: "+32", iso: "be" },
  { name: "Switzerland", dialCode: "+41", iso: "ch" },
  { name: "Austria", dialCode: "+43", iso: "at" },
  { name: "Russia", dialCode: "+7", iso: "ru" },
  { name: "Ukraine", dialCode: "+380", iso: "ua" },
  { name: "Spain", dialCode: "+34", iso: "es" },
  { name: "Portugal", dialCode: "+351", iso: "pt" },
  { name: "Turkey", dialCode: "+90", iso: "tr" },
  { name: "United States", dialCode: "+1", iso: "us" },
  { name: "Canada", dialCode: "+1", iso: "ca" },
  { name: "Brazil", dialCode: "+55", iso: "br" },
  { name: "Australia", dialCode: "+61", iso: "au" },
  { name: "Sweden", dialCode: "+46", iso: "se" },
  { name: "Norway", dialCode: "+47", iso: "no" },
  { name: "Denmark", dialCode: "+45", iso: "dk" },
  { name: "Finland", dialCode: "+358", iso: "fi" },
  { name: "Czech Republic", dialCode: "+420", iso: "cz" },
  { name: "Slovakia", dialCode: "+421", iso: "sk" },
  { name: "Romania", dialCode: "+40", iso: "ro" },
  { name: "Hungary", dialCode: "+36", iso: "hu" },
  { name: "Serbia", dialCode: "+381", iso: "rs" },
  { name: "Croatia", dialCode: "+385", iso: "hr" },
  { name: "Slovenia", dialCode: "+386", iso: "si" },
  { name: "Ireland", dialCode: "+353", iso: "ie" },
  { name: "Greece", dialCode: "+30", iso: "gr" },
  { name: "Saudi Arabia", dialCode: "+966", iso: "sa" },
  { name: "United Arab Emirates", dialCode: "+971", iso: "ae" },
  { name: "Kuwait", dialCode: "+965", iso: "kw" },
  { name: "Qatar", dialCode: "+974", iso: "qa" },
  { name: "Bahrain", dialCode: "+973", iso: "bh" },
  { name: "Oman", dialCode: "+968", iso: "om" },
  { name: "Jordan", dialCode: "+962", iso: "jo" },
  { name: "Lebanon", dialCode: "+961", iso: "lb" },
  { name: "Morocco", dialCode: "+212", iso: "ma" },
  { name: "Algeria", dialCode: "+213", iso: "dz" },
  { name: "Tunisia", dialCode: "+216", iso: "tn" },
  { name: "Libya", dialCode: "+218", iso: "ly" },
  { name: "South Africa", dialCode: "+27", iso: "za" },
  { name: "India", dialCode: "+91", iso: "in" },
  { name: "Pakistan", dialCode: "+92", iso: "pk" },
  { name: "China", dialCode: "+86", iso: "cn" },
  { name: "Japan", dialCode: "+81", iso: "jp" },
  { name: "South Korea", dialCode: "+82", iso: "kr" },
];


const germanNationalityNames: Record<string, string> = {
  "Egyptian": "Ägyptisch",
  "German": "Deutsch",
  "British": "Britisch",
  "French": "Französisch",
  "Italian": "Italienisch",
  "Polish": "Polnisch",
  "Dutch": "Niederländisch",
  "Belgian": "Belgisch",
  "Swiss": "Schweizerisch",
  "Austrian": "Österreichisch",
  "Russian": "Russisch",
  "Ukrainian": "Ukrainisch",
  "Spanish": "Spanisch",
  "Portuguese": "Portugiesisch",
  "Turkish": "Türkisch",
  "American": "Amerikanisch",
  "Canadian": "Kanadisch",
  "Brazilian": "Brasilianisch",
  "Australian": "Australisch",
  "Swedish": "Schwedisch",
  "Norwegian": "Norwegisch",
  "Danish": "Dänisch",
  "Finnish": "Finnisch",
  "Czech": "Tschechisch",
  "Slovak": "Slowakisch",
  "Romanian": "Rumänisch",
  "Hungarian": "Ungarisch",
  "Serbian": "Serbisch",
  "Croatian": "Kroatisch",
  "Slovenian": "Slowenisch",
  "Irish": "Irisch",
  "Greek": "Griechisch",
  "Saudi": "Saudi-arabisch",
  "Emirati": "Emiratisch",
  "Kuwaiti": "Kuwaitisch",
  "Qatari": "Katarisch",
  "Bahraini": "Bahrainisch",
  "Omani": "Omanisch",
  "Jordanian": "Jordanisch",
  "Lebanese": "Libanesisch",
  "Moroccan": "Marokkanisch",
  "Algerian": "Algerisch",
  "Tunisian": "Tunesisch",
  "Libyan": "Libysch",
  "South African": "Südafrikanisch",
  "Indian": "Indisch",
  "Pakistani": "Pakistanisch",
  "Chinese": "Chinesisch",
  "Japanese": "Japanisch",
  "Korean": "Koreanisch"
};
const germanCountryNames: Record<string, string> = {
  "Egypt": "Ägypten",
  "Germany": "Deutschland",
  "United Kingdom": "Vereinigtes Königreich",
  "France": "Frankreich",
  "Italy": "Italien",
  "Poland": "Polen",
  "Netherlands": "Niederlande",
  "Belgium": "Belgien",
  "Switzerland": "Schweiz",
  "Austria": "Österreich",
  "Russia": "Russland",
  "Ukraine": "Ukraine",
  "Spain": "Spanien",
  "Portugal": "Portugal",
  "Turkey": "Türkei",
  "United States": "Vereinigte Staaten",
  "Canada": "Kanada",
  "Brazil": "Brasilien",
  "Australia": "Australien",
  "Sweden": "Schweden",
  "Norway": "Norwegen",
  "Denmark": "Dänemark",
  "Finland": "Finnland",
  "Czech Republic": "Tschechien",
  "Slovakia": "Slowakei",
  "Romania": "Rumänien",
  "Hungary": "Ungarn",
  "Serbia": "Serbien",
  "Croatia": "Kroatien",
  "Slovenia": "Slowenien",
  "Ireland": "Irland",
  "Greece": "Griechenland",
  "Saudi Arabia": "Saudi-Arabien",
  "United Arab Emirates": "Vereinigte Arabische Emirate",
  "Kuwait": "Kuwait",
  "Qatar": "Katar",
  "Bahrain": "Bahrain",
  "Oman": "Oman",
  "Jordan": "Jordanien",
  "Lebanon": "Libanon",
  "Morocco": "Marokko",
  "Algeria": "Algerien",
  "Tunisia": "Tunesien",
  "Libya": "Libyen",
  "South Africa": "Südafrika",
  "India": "Indien",
  "Pakistan": "Pakistan",
  "China": "China",
  "Japan": "Japan",
  "South Korea": "Südkorea"
};
const displayNationality = (value: string, isGerman: boolean, isFrench: boolean, isRomanian: boolean, isRussian: boolean, isItalian: boolean, isPolish: boolean) => isGerman ? (germanNationalityNames[value] || value) : isFrench ? frenchHomeText(value) : isRomanian ? romanianHomeText(value) : isRussian ? russianHomeText(value) : isItalian ? italianHomeText(value) : isPolish ? polishHomeText(value) : value;
const displayCountryName = (value: string, isGerman: boolean, isFrench: boolean, isRomanian: boolean, isRussian: boolean, isItalian: boolean, isPolish: boolean) => isGerman ? (germanCountryNames[value] || value) : isFrench ? frenchHomeText(value) : isRomanian ? romanianHomeText(value) : isRussian ? russianHomeText(value) : isItalian ? italianHomeText(value) : isPolish ? polishHomeText(value) : value;

const FlagIcon = ({
  iso,
  name,
}: {
  iso: string;
  name: string;
}) => (
  <img
    src={`https://flagcdn.com/24x18/${iso}.png`}
    srcSet={`https://flagcdn.com/48x36/${iso}.png 2x`}
    alt={name}
    width={24}
    height={18}
    className="inline-block rounded-sm object-cover"
  />
);

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function BookingForm({
  tourName,
  adultPrice,
  infantPrice = 0,
  tourType,
  included,
}: BookingFormProps) {
  const childPrice = adultPrice / 2;
  const { currency, formatCurrency, rate } = useCurrency();
  const { locale } = useSiteLocale();

  const [isGerman, setIsGerman] = useState(locale === "de");
  const [isFrench, setIsFrench] = useState(locale === "fr");
  const [isRomanian, setIsRomanian] = useState(locale === "ro");
  const [isRussian, setIsRussian] = useState(locale === "ru");
  const [isItalian, setIsItalian] = useState(locale === "it");
  const [isPolish, setIsPolish] = useState(locale === "pl");
  const displayTourName = isPolish ? polishTourValue(tourName) : isItalian ? italianTourValue(tourName) : isFrench ? frenchTourValue(tourName) : isRomanian ? romanianTourValue(tourName) : isRussian ? russianTourValue(tourName) : tourName;
  useEffect(() => { setIsGerman(locale === "de"); setIsFrench(locale === "fr"); setIsRomanian(locale === "ro"); setIsRussian(locale === "ru"); setIsItalian(locale === "it"); setIsPolish(locale === "pl"); }, [locale]);

  const [name, setName] = useState("");
  const [nationality, setNationality] = useState("");
  const [isNationalityOpen, setIsNationalityOpen] = useState(false);
  const [selectedCountry, setSelectedCountry] = useState(countryCodes[0]);
  const [isCountryOpen, setIsCountryOpen] = useState(false);
  const [countrySearch, setCountrySearch] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [hotel, setHotel] = useState("");
  const [roomNumber, setRoomNumber] = useState("");
  const [date, setDate] = useState("");
  const [adults, setAdults] = useState("1");
  const [children, setChildren] = useState("0");
  const [infants, setInfants] = useState("0");
  const [notes, setNotes] = useState("");
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [childrenAgeValues, setChildrenAgeValues] = useState<string[]>([]);
  const [infantAgeValues, setInfantAgeValues] = useState<string[]>([]);
  const [submitAttempted, setSubmitAttempted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const childAges = Array.from(
    { length: Number(children || 0) },
    (_, i) => i
  );

  const infantAges = Array.from(
    { length: Number(infants || 0) },
    (_, i) => i
  );

  const totalGuests =
    Number(adults || 0) +
    Number(children || 0) +
    Number(infants || 0);

  const totalPrice =
    Number(adults || 0) * adultPrice +
    Number(children || 0) * childPrice +
    Number(infants || 0) * infantPrice;

  const filteredNationalities = useMemo(() => {
    if (!nationality) {
      return [];
    }

    return nationalities
      .filter((n) =>
        n.toLowerCase().includes(nationality.toLowerCase()) ||
        (germanNationalityNames[n] || n).toLowerCase().includes(nationality.toLowerCase()) ||
        frenchHomeText(n).toLowerCase().includes(nationality.toLowerCase()) || romanianHomeText(n).toLowerCase().includes(nationality.toLowerCase()) || italianHomeText(n).toLowerCase().includes(nationality.toLowerCase())
      )
      .slice(0, 6);
  }, [nationality]);

  const filteredCountryCodes = useMemo(() => {
    if (!countrySearch) {
      return countryCodes;
    }

    return countryCodes.filter(
      (c) =>
        c.name.toLowerCase().includes(countrySearch.toLowerCase()) ||
        (germanCountryNames[c.name] || c.name).toLowerCase().includes(countrySearch.toLowerCase()) ||
        frenchHomeText(c.name).toLowerCase().includes(countrySearch.toLowerCase()) || romanianHomeText(c.name).toLowerCase().includes(countrySearch.toLowerCase()) || italianHomeText(c.name).toLowerCase().includes(countrySearch.toLowerCase()) ||
        c.dialCode.includes(countrySearch)
    );
  }, [countrySearch]);

  const tomorrowIso = useMemo(() => {
    const d = new Date();
    d.setDate(d.getDate() + 1);

    const yyyy = d.getFullYear();
    const mm = String(d.getMonth() + 1).padStart(2, "0");
    const dd = String(d.getDate()).padStart(2, "0");

    return `${yyyy}-${mm}-${dd}`;
  }, []);

  const isPhoneValid =
    phone.replace(/\D/g, "").length >= 6;

  const isEmailValid =
    EMAIL_REGEX.test(email.trim());

  const isNameValid =
    name.trim().length >= 2;

  const isDateValid =
    date.length > 0 && date >= tomorrowIso;

  const allChildAgesSet = childAges.every((_, i) =>
    Boolean(childrenAgeValues[i])
  );

  const allInfantAgesSet = infantAges.every((_, i) =>
    Boolean(infantAgeValues[i])
  );

  const isFormValid =
    isNameValid &&
    isPhoneValid &&
    isEmailValid &&
    isDateValid &&
    allChildAgesSet &&
    allInfantAgesSet &&
    termsAccepted;

  const inputClass = (invalid: boolean) =>
    `w-full rounded-2xl border bg-white px-4 py-3.5 text-gray-900 placeholder:text-gray-400 shadow-[0_4px_18px_rgba(7,26,54,0.04)] transition-all duration-200 focus:outline-none focus:ring-4 ${
      invalid
        ? "border-red-400 focus:border-red-500 focus:ring-red-100"
        : "border-gray-200 focus:border-[#071a36] focus:ring-blue-100"
    }`;

  const labelClass =
    "mb-2.5 block text-sm font-bold tracking-wide text-[#071a36]";

  const errorText = (msg: ReactNode) => (
    <p className="mt-2 text-sm font-semibold text-red-600">
      {msg}
    </p>
  );

  const handleSubmit = async () => {
    setSubmitAttempted(true);

    if (!isFormValid) {
      return;
    }

    if (isSubmitting) {
      return;
    }

    setIsSubmitting(true);

    try {
      console.log("====================================");
      console.log("BOOKING START");
      console.log("====================================");

      /*
       * 1. Get current user or create anonymous session
       */
      let {
        data: { user },
        error: userError,
      } = await supabase.auth.getUser();

      console.log("CURRENT USER:", user);
      console.log("USER ERROR:", userError);

      if (userError) {
        console.error(
          "SUPABASE AUTH ERROR:",
          userError
        );

        alert(
          localStorage.getItem("via-blue-language") === "pl" ? "Nie udało się zweryfikować Twojego konta. Spróbuj ponownie." : localStorage.getItem("via-blue-language") === "de" ? "Dein Konto konnte nicht überprüft werden. Bitte versuche es erneut." : localStorage.getItem("via-blue-language") === "fr" ? "Impossible de vérifier votre compte. Veuillez réessayer." : "Unable to verify your account. Please try again."
        );

        return;
      }

      if (!user) {
        console.log(
          "NO USER FOUND — STARTING ANONYMOUS SESSION"
        );

        const {
          data: anonData,
          error: anonError,
        } = await supabase.auth.signInAnonymously();

        console.log(
          "ANONYMOUS USER:",
          anonData?.user
        );

        console.log(
          "ANONYMOUS ERROR:",
          anonError
        );

        if (anonError || !anonData.user) {
          console.error(
            "ANONYMOUS SIGN-IN FAILED:",
            anonError
          );

          alert(
            localStorage.getItem("via-blue-language") === "pl" ? "Nie udało się rozpocząć sesji rezerwacji. Spróbuj ponownie." : localStorage.getItem("via-blue-language") === "de" ? "Deine Buchungssitzung konnte nicht gestartet werden. Bitte versuche es erneut." : localStorage.getItem("via-blue-language") === "fr" ? "Impossible de démarrer votre session de réservation. Veuillez réessayer." : "Unable to start your booking session. Please try again."
          );

          return;
        }

        user = anonData.user;
      }

      /*
       * 2. Prepare phone
       */
      const cleanPhone = phone.replace(/\D/g, "");

      const fullPhone =
        `${selectedCountry.dialCode} ${cleanPhone}`;

      /*
       * 3. Prepare booking data
       */
      const bookingData = {
        user_id: user.id,
        booking_type: tourType,
        tour_name: tourName,
        tour_date: date,
        guests: totalGuests,
        total_price: totalPrice,
        status: "pending",
        booking_details: {
          name: name.trim(),
          nationality:
            nationality.trim() || (isPolish ? "Nie podano" : "Not specified"),
          email: email.trim(),
          phone: fullPhone,
          hotel:
            hotel.trim() || (isPolish ? "Nie podano" : "Not specified"),
          room_number:
            roomNumber.trim() || (isPolish ? "Nie podano" : "Not specified"),
          adults: Number(adults),
          children: Number(children),
          infants: Number(infants),
          children_ages:
            childrenAgeValues.filter(Boolean),
          infant_ages:
            infantAgeValues.filter(Boolean),
          adult_price: adultPrice,
          child_price: childPrice,
          infant_price: infantPrice,
          selected_currency: currency,
          exchange_rate: rate,
          displayed_total_price: formatCurrency(totalPrice),
          notes: notes.trim(),
          terms_accepted: true,
          terms_version: "2026-12-06",
        },
      };

      console.log(
        "BOOKING DATA:",
        bookingData
      );

      /*
       * 4. Insert booking
       */
      const {
        error: bookingError,
      } = await supabase
        .from("bookings")
        .insert(bookingData);

      /*
       * 5. Stop completely if Supabase rejected
       */
      if (bookingError) {
        console.error(
          "===================================="
        );

        console.error(
          "BOOKING INSERT FAILED"
        );

        console.error(
          "FULL ERROR:",
          bookingError
        );

        console.error(
          "MESSAGE:",
          bookingError.message
        );

        console.error(
          "DETAILS:",
          bookingError.details
        );

        console.error(
          "HINT:",
          bookingError.hint
        );

        console.error(
          "CODE:",
          bookingError.code
        );

        console.error(
          "===================================="
        );

        alert(
          localStorage.getItem("via-blue-language") === "pl" ? "Nie udało się zapisać rezerwacji. Spróbuj ponownie." : localStorage.getItem("via-blue-language") === "de" ? "Deine Buchung konnte nicht gespeichert werden. Bitte versuche es erneut." : localStorage.getItem("via-blue-language") === "fr" ? "Votre réservation n’a pas pu être enregistrée. Veuillez réessayer." : "Your booking could not be saved. Please try again."
        );

        return;
      }

      /*
       * 6. If we reached this point,
       * Supabase accepted the INSERT.
       */
      console.log(
        "===================================="
      );

      console.log(
        "BOOKING SAVED SUCCESSFULLY"
      );

      console.log(
        "===================================="
      );

      /*
       * 7. WhatsApp message
       */
      const message = `🌴 ${isPolish ? "NOWE ZGŁOSZENIE REZERWACJI" : "NEW BOOKING REQUEST"}

🏝️ ${isPolish ? "Wycieczka:" : "Tour:"} ${displayTourName}

👤 ${isPolish ? "Imię i nazwisko:" : "Full Name:"} ${name.trim()}

🌍 ${isPolish ? "Narodowość:" : "Nationality:"} ${nationality.trim() || (isPolish ? "Nie podano" : "Not specified")}

✉️ ${isPolish ? "E-mail:" : "Email:"} ${email.trim()}

🏨 ${isPolish ? "Hotel:" : "Hotel:"} ${hotel.trim() || (isPolish ? "Nie podano" : "Not specified")}

🚪 ${isPolish ? "Numer pokoju:" : "Room Number:"} ${roomNumber.trim() || (isPolish ? "Nie podano" : "Not specified")}

📅 ${isPolish ? "Data:" : "Date:"} ${date}

👨 ${isPolish ? "Dorośli:" : "Adults:"} ${adults}

🧒 ${isPolish ? "Dzieci:" : "Children:"} ${children}

👶 ${isPolish ? "Małe dzieci:" : "Infants:"} ${infants}

👥 ${isPolish ? "Łączna liczba gości:" : "Total Guests:"} ${totalGuests}

🧒 ${isPolish ? "Wiek dzieci:" : "Children Ages:"} ${
        childrenAgeValues.filter(Boolean).join(", ") || "-"
      }

👶 ${isPolish ? "Wiek małych dzieci:" : "Infant Ages:"} ${
        infantAgeValues.filter(Boolean).join(", ") || "-"
      }

💰 ${isPolish ? "Cena za osobę dorosłą:" : "Adult Price:"} ${formatCurrency(adultPrice)}

💰 ${isPolish ? "Cena za dziecko:" : "Child Price:"} ${formatCurrency(childPrice)}

💰 ${isPolish ? "Cena za małe dziecko:" : "Infant Price:"} ${formatCurrency(infantPrice)}

💰 ${isPolish ? "Cena całkowita:" : "Total Price:"} ${formatCurrency(totalPrice)}\n\n💶 ${isPolish ? "Oryginalna suma w EUR:" : "Original EUR Total:"} €${totalPrice}\n\n${isPolish ? "Waluta:" : "Currency:"} ${currency} (${isPolish ? "kurs" : "rate"}: ${rate || (isPolish ? "niedostępny" : "unavailable")})

📱 WhatsApp: ${fullPhone}

📝 ${isPolish ? "Uwagi:" : "Notes:"}

${notes.trim() || "-"}`;

      /*
       * 8. WhatsApp URL
       */
      const whatsappUrl =
        `https://wa.me/201091920706?text=${encodeURIComponent(
          message
        )}`;

      /*
       * 9. Open WhatsApp ONLY after
       * successful database INSERT.
       */
      window.open(
        whatsappUrl,
        "_blank",
        "noopener,noreferrer"
      );

      /*
       * 10. Success
       */
      alert(
        (localStorage.getItem("via-blue-language") === "pl" ? "Rezerwacja została pomyślnie zapisana!" : localStorage.getItem("via-blue-language") === "de" ? "Buchung erfolgreich gespeichert!" : localStorage.getItem("via-blue-language") === "fr" ? "Réservation enregistrée avec succès !" : "Booking saved successfully!")
      );
    } catch (error) {
      console.error(
        "===================================="
      );

      console.error(
        "UNEXPECTED BOOKING ERROR"
      );

      console.error(
        error
      );

      console.error(
        "===================================="
      );

      alert(
        localStorage.getItem("via-blue-language") === "pl" ? "Wystąpił błąd podczas wysyłania rezerwacji. Spróbuj ponownie." : localStorage.getItem("via-blue-language") === "de" ? "Beim Senden Ihrer Buchung ist ein Fehler aufgetreten. Bitte versuchen Sie es erneut." : localStorage.getItem("via-blue-language") === "fr" ? "Une erreur s’est produite lors de l’envoi de votre réservation. Veuillez réessayer." : "Something went wrong while submitting your booking. Please try again."
      );
    } finally {
      setIsSubmitting(false);

      console.log(
        "BOOKING END"
      );
    }
  };

  return (
    <main className="min-h-screen bg-[#f5f7fa] px-4 py-8 sm:px-6 lg:py-12">
      <div className="mx-auto max-w-7xl">

        {/* Header */}
        <div className="relative mb-8 overflow-hidden rounded-[30px] bg-[#071a36] shadow-[0_24px_70px_rgba(7,26,54,0.18)]">
          <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-orange-500/10 blur-3xl" />
          <div className="absolute -bottom-32 left-1/3 h-80 w-80 rounded-full bg-blue-500/10 blur-3xl" />

          <div className="relative p-7 sm:p-9 md:p-12">
            <div className="inline-flex items-center rounded-full border border-white/10 bg-white/[0.07] px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-orange-400 shadow-lg backdrop-blur-md">
              {displayTourName.toUpperCase()}
            </div>

            <h1 className="mt-5 max-w-3xl text-4xl font-black tracking-tight text-white sm:text-5xl md:text-6xl">
              <HomeText en="Book Your Tour" de="Buchen Sie Ihre Tour" />
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-7 text-blue-100/80 sm:text-lg">
              <HomeText en={`Reserve your ${displayTourName} experience quickly and securely`} de={`Buchen Sie Ihr ${tourName}-Erlebnis schnell und sicher`} />
              <HomeText en="through WhatsApp" de="über WhatsApp" />
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <div className="rounded-full border border-white/10 bg-white/[0.06] px-4 py-2 text-sm font-semibold text-white/90 backdrop-blur-md">
                {isPolish ? polishTourValue(tourType) : tourType}
              </div>

              <div className="rounded-full border border-orange-400/20 bg-orange-500/10 px-4 py-2 text-sm font-bold text-orange-300 backdrop-blur-md">
                {formatCurrency(adultPrice)} <HomeText en="per adult" de="pro Erwachsenem" />
              </div>
            </div>
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">

          {/* FORM */}
          <div className="rounded-[28px] border border-gray-200/80 bg-white p-6 shadow-[0_20px_60px_rgba(7,26,54,0.08)] sm:p-8 lg:col-span-2">
            <div className="mb-8 border-b border-gray-100 pb-6">
              <p className="mb-2 text-xs font-black uppercase tracking-[0.18em] text-orange-500">
                <HomeText en="Guest Details" de="Angaben zum Gast" />
              </p>

              <h2 className="text-2xl font-black tracking-tight text-[#071a36] sm:text-3xl">
                <HomeText en="Guest Information" de="Gastinformationen" />
              </h2>

              <p className="mt-2 text-sm text-gray-500">
                <HomeText en="Tell us who will be joining the experience" de="Teilen Sie uns mit, wer an diesem Erlebnis teilnimmt" />
              </p>
            </div>

            <div className="grid gap-5 md:grid-cols-2">

              {/* Name */}
              <div>
                <label className={labelClass}>
                  <HomeText en="Full Name *" de="Vollständiger Name *" />
                </label>

                <input
                  type="text"
                  placeholder={isPolish ? "Wpisz imię i nazwisko *" : isGerman ? "Vollständigen Namen eingeben *" : isFrench ? "Saisir le nom complet *" : isRomanian ? "Introdu numele complet *" : isRussian ? "Введите полное имя *" : "Enter full name *"}
                  value={name}
                  onChange={(e) =>
                    setName(e.target.value)
                  }
                  className={inputClass(
                    submitAttempted && !isNameValid
                  )}
                />

                {submitAttempted &&
                  !isNameValid &&
                  errorText(
                    <HomeText en="Please enter the guest's full name" de="Bitte geben Sie den vollständigen Namen des Gastes ein" />
                  )}
              </div>

              {/* Nationality */}
              <div className="relative">
                <label className={labelClass}>
                  <HomeText en="Nationality" de="Nationalität" />
                </label>

                <input
                  type="text"
                  placeholder={isPolish ? "Narodowość" : isGerman ? "Nationalität" : isFrench ? "Nationalité" : isRomanian ? "Naționalitate" : isRussian ? "Гражданство" : isItalian ? "Nazionalità" : "Nationality"}
                  value={displayNationality(nationality, isGerman, isFrench, isRomanian, isRussian, isItalian, isPolish)}
                  onChange={(e) => {
                    setNationality(e.target.value);
                    setIsNationalityOpen(true);
                  }}
                  onFocus={() =>
                    setIsNationalityOpen(true)
                  }
                  onBlur={() =>
                    setTimeout(
                      () =>
                        setIsNationalityOpen(false),
                      150
                    )
                  }
                  className={inputClass(false)}
                />

                {isNationalityOpen &&
                  filteredNationalities.length > 0 && (
                    <div className="absolute z-20 mt-2 w-full overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-[0_20px_50px_rgba(7,26,54,0.14)]">
                      {filteredNationalities.map(
                        (item) => (
                          <button
                            key={item}
                            type="button"
                            onMouseDown={(e) =>
                              e.preventDefault()
                            }
                            onClick={() => {
                              setNationality(item);
                              setIsNationalityOpen(false);
                            }}
                            className="block w-full px-4 py-3 text-left text-gray-900 transition hover:bg-blue-50"
                          >
                            {displayNationality(item, isGerman, isFrench, isRomanian, isRussian, isItalian, isPolish)}
                          </button>
                        )
                      )}
                    </div>
                  )}
              </div>
            </div>

            {/* Email + Phone */}
            <div className="mt-5 grid gap-5 md:grid-cols-2">

              {/* Email */}
              <div>
                <label className={labelClass}>
                  <HomeText en="Email *" de="E-Mail *" />
                </label>

                <input
                  type="email"
                  placeholder={isPolish ? "E-mail *" : isGerman ? "E-Mail *" : isFrench ? "E-mail *" : isRomanian ? "E-mail *" : isRussian ? "Электронная почта *" : "Email *"}
                  value={email}
                  onChange={(e) =>
                    setEmail(e.target.value)
                  }
                  className={inputClass(
                    submitAttempted &&
                    !isEmailValid
                  )}
                />

                {submitAttempted &&
                  !isEmailValid &&
                  errorText(
                    <HomeText en="Please enter a valid email address" de="Bitte geben Sie eine gültige E-Mail-Adresse ein" />
                  )}
              </div>

              {/* Phone */}
              <div>
                <label className={labelClass}>
                  <HomeText en="WhatsApp Number *" de="WhatsApp-Nummer *" />
                </label>

                <div className="flex gap-2">
                  <div className="relative">
                    <button
                      type="button"
                      onClick={() =>
                        setIsCountryOpen(
                          (v) => !v
                        )
                      }
                      className="flex h-full items-center gap-2 rounded-2xl border border-gray-200 bg-white px-3 py-3.5 text-gray-900 shadow-[0_4px_18px_rgba(7,26,54,0.04)] transition hover:border-[#071a36]"
                    >
                      <FlagIcon
                        iso={selectedCountry.iso}
                        name={displayCountryName(selectedCountry.name, isGerman, isFrench, isRomanian, isRussian, isItalian, isPolish)}
                      />

                      <span className="font-bold">
                        {selectedCountry.dialCode}
                      </span>

                      <span className="text-xs text-gray-400">
                        ▾
                      </span>
                    </button>

                    {isCountryOpen && (
                      <div className="absolute z-30 mt-2 w-72 overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-[0_20px_50px_rgba(7,26,54,0.14)]">
                        <input
                          type="text"
                          placeholder={isPolish ? "Szukaj kraju..." : isGerman ? "Land suchen..." : isFrench ? "Rechercher un pays..." : isRomanian ? "Caută țara..." : isRussian ? "Поиск страны..." : "Search country..."}
                          value={countrySearch}
                          onChange={(e) =>
                            setCountrySearch(
                              e.target.value
                            )
                          }
                          className="w-full border-b border-gray-200 p-3 text-gray-900 focus:outline-none"
                          autoFocus
                        />

                        <div className="max-h-64 overflow-y-auto">
                          {filteredCountryCodes.map(
                            (c) => (
                              <button
                                key={c.name}
                                type="button"
                                onMouseDown={(e) =>
                                  e.preventDefault()
                                }
                                onClick={() => {
                                  setSelectedCountry(c);
                                  setIsCountryOpen(false);
                                  setCountrySearch("");
                                }}
                                className="flex w-full items-center gap-3 px-4 py-3 text-left text-gray-900 transition hover:bg-blue-50"
                              >
                                <FlagIcon
                                  iso={c.iso}
                                  name={displayCountryName(c.name, isGerman, isFrench, isRomanian, isRussian, isItalian, isPolish)}
                                />

                                <span className="flex-1">
                                  {displayCountryName(c.name, isGerman, isFrench, isRomanian, isRussian, isItalian, isPolish)}
                                </span>

                                <span className="font-bold text-gray-500">
                                  {c.dialCode}
                                </span>
                              </button>
                            )
                          )}
                        </div>
                      </div>
                    )}
                  </div>

                  <input
                    type="tel"
                    placeholder={isPolish ? "Numer" : isGerman ? "Nummer" : isFrench ? "Numéro" : isRomanian ? "Număr" : isRussian ? "Номер" : "Number"}
                    value={phone}
                    onChange={(e) =>
                      setPhone(e.target.value)
                    }
                    className={
                      inputClass(
                        submitAttempted &&
                        !isPhoneValid
                      ) + " flex-1"
                    }
                  />
                </div>

                {submitAttempted &&
                  !isPhoneValid &&
                  errorText(
                    <HomeText en="Please enter a valid number (at least 6 digits)" de="Bitte geben Sie eine gültige Nummer mit mindestens 6 Ziffern ein" />
                  )}
              </div>
            </div>

            {/* Hotel */}
            <div className="mb-8 mt-12 border-b border-gray-100 pb-8">
              <p className="mb-2 text-xs font-black uppercase tracking-[0.18em] text-orange-500">
                <HomeText en="Stay Details" de="Angaben zur Unterkunft" />
              </p>

              <h2 className="text-2xl font-black tracking-tight text-[#071a36]">
                <HomeText en="Hotel Information" de="Hotelinformationen" />
              </h2>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              <div>
                <label className={labelClass}>
                  <HomeText en="Hotel Name" de="Hotelname" />
                </label>

                <input
                  type="text"
                  placeholder={isPolish ? "Nazwa hotelu" : isGerman ? "Hotelname" : isFrench ? "Nom de l’hôtel" : isRomanian ? "Numele hotelului" : isRussian ? "Название отеля" : "Hotel name"}
                  value={hotel}
                  onChange={(e) =>
                    setHotel(e.target.value)
                  }
                  className={inputClass(false)}
                />
              </div>

              <div>
                <label className={labelClass}>
                  <HomeText en="Room Number" de="Zimmernummer" />
                </label>

                <input
                  type="text"
                  placeholder={isPolish ? "Numer pokoju" : isGerman ? "Zimmernummer" : isFrench ? "Numéro de chambre" : isRomanian ? "Numărul camerei" : isRussian ? "Номер комнаты" : "Room number"}
                  value={roomNumber}
                  onChange={(e) =>
                    setRoomNumber(e.target.value)
                  }
                  className={inputClass(false)}
                />
              </div>
            </div>

            {/* Tour Date */}
            <div className="mb-8 mt-12 border-b border-gray-100 pb-8">
              <p className="mb-2 text-xs font-black uppercase tracking-[0.18em] text-orange-500">
                <HomeText en="Experience Details" de="Erlebnisdetails" />
              </p>

              <h2 className="text-2xl font-black tracking-tight text-[#071a36]">
                <HomeText en="Tour Information" de="Tourinformationen" />
              </h2>
            </div>

            <label className={labelClass}>
              <HomeText en="Tour Date *" de="Reisedatum *" />
            </label>

            <input
              type="date"
              value={date}
              min={tomorrowIso}
              onChange={(e) =>
                setDate(e.target.value)
              }
              className={inputClass(
                submitAttempted && !isDateValid
              )}
            />

            {submitAttempted &&
              !isDateValid &&
              errorText(
                <HomeText en="Please select a valid tour date (from tomorrow onward)" de="Bitte wählen Sie ein gültiges Ausflugsdatum ab morgen." />
              )}

            {/* Guests */}
            <div className="mb-8 mt-12 border-b border-gray-100 pb-8">
              <p className="mb-2 text-xs font-black uppercase tracking-[0.18em] text-orange-500">
                <HomeText en="Travelers" de="Reisende" />
              </p>

              <h2 className="text-2xl font-black tracking-tight text-[#071a36]">
                <HomeText en="Guests" de="Gäste" />
              </h2>
            </div>

            <div className="grid gap-5 md:grid-cols-3">

              {/* Adults */}
              <div>
                <label className={labelClass}>
                  <HomeText en="Adults" de="Erwachsene" />
                </label>

                <select
                  value={adults}
                  onChange={(e) =>
                    setAdults(e.target.value)
                  }
                  className={inputClass(false)}
                >
                  {Array.from(
                    { length: 20 },
                    (_, i) => (
                      <option
                        key={i + 1}
                        value={i + 1}
                      >
                        {i + 1}
                      </option>
                    )
                  )}
                </select>
              </div>

              {/* Children */}
              <div>
                <label className={labelClass}>
                  <HomeText en="Children (5-10)" de="Kinder (5–10)" />
                </label>

                <select
                  value={children}
                  onChange={(e) => {
                    const value = e.target.value;

                    setChildren(value);

                    setChildrenAgeValues(
                      (current) =>
                        current.slice(
                          0,
                          Number(value)
                        )
                    );
                  }}
                  className={inputClass(false)}
                >
                  {Array.from(
                    { length: 11 },
                    (_, i) => (
                      <option
                        key={i}
                        value={i}
                      >
                        {i}
                      </option>
                    )
                  )}
                </select>
              </div>

              {/* Infants */}
              <div>
                <label className={labelClass}>
                  <HomeText en="Infants (1-4)" de="Kleinkinder (1–4)" />
                </label>

                <select
                  value={infants}
                  onChange={(e) => {
                    const value = e.target.value;

                    setInfants(value);

                    setInfantAgeValues(
                      (current) =>
                        current.slice(
                          0,
                          Number(value)
                        )
                    );
                  }}
                  className={inputClass(false)}
                >
                  {Array.from(
                    { length: 11 },
                    (_, i) => (
                      <option
                        key={i}
                        value={i}
                      >
                        {i}
                      </option>
                    )
                  )}
                </select>
              </div>
            </div>

            {/* Children Ages */}
            {childAges.length > 0 && (
              <div className="mt-7 rounded-2xl border border-blue-100 bg-blue-50/50 p-5">
                <h3 className="mb-4 text-lg font-black text-[#071a36]">
                  <HomeText en="Children Ages (5-10 years)" de="Alter der Kinder (5–10 Jahre)" />
                </h3>

                <div className="grid gap-4 md:grid-cols-2">
                  {childAges.map((_, index) => (
                    <div key={index}>
                      <select
                        value={
                          childrenAgeValues[index] || ""
                        }
                        className={inputClass(
                          submitAttempted &&
                          !childrenAgeValues[index]
                        )}
                        onChange={(e) => {
                          const updated = [
                            ...childrenAgeValues,
                          ];

                          updated[index] =
                            e.target.value;

                          setChildrenAgeValues(
                            updated
                          );
                        }}
                      >
                        <option value="">
                          {isPolish ? `Wybierz wiek dziecka ${index + 1}` : isGerman ? `Alter für Kind ${index + 1} auswählen` : isFrench ? `Choisir l’âge de l’enfant ${index + 1}` : isRomanian ? `Alege vârsta copilului ${index + 1}` : isRussian ? `Выберите возраст ребёнка ${index + 1}` : `Select Child ${index + 1} Age`}
                        </option>

                        <option value="5">
                          {isPolish ? "5 lat" : isGerman ? "5 Jahre" : isFrench ? "5 ans" : isRomanian ? "5 ani" : isRussian ? "5 лет" : "5 years"}
                        </option>

                        <option value="6">
                          {isPolish ? "6 lat" : isGerman ? "6 Jahre" : isFrench ? "6 ans" : isRomanian ? "6 ani" : isRussian ? "6 лет" : "6 years"}
                        </option>

                        <option value="7">
                          {isPolish ? "7 lat" : isGerman ? "7 Jahre" : isFrench ? "7 ans" : isRomanian ? "7 ani" : isRussian ? "7 лет" : "7 years"}
                        </option>

                        <option value="8">
                          {isPolish ? "8 lat" : isGerman ? "8 Jahre" : isFrench ? "8 ans" : isRomanian ? "8 ani" : isRussian ? "8 лет" : "8 years"}
                        </option>

                        <option value="9">
                          {isPolish ? "9 lat" : isGerman ? "9 Jahre" : isFrench ? "9 ans" : isRomanian ? "9 ani" : isRussian ? "9 лет" : "9 years"}
                        </option>

                        <option value="10">
                          {isPolish ? "10 lat" : isGerman ? "10 Jahre" : isFrench ? "10 ans" : isRomanian ? "10 ani" : isRussian ? "10 лет" : "10 years"}
                        </option>
                      </select>

                      {submitAttempted &&
                        !childrenAgeValues[index] &&
                        errorText(
                          <HomeText en={`Select an age for Child ${index + 1}`} de={`Bitte wählen Sie das Alter für Kind ${index + 1} aus`} />
                        )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Infant Ages */}
            {infantAges.length > 0 && (
              <div className="mt-7 rounded-2xl border border-orange-100 bg-orange-50/50 p-5">
                <h3 className="mb-4 text-lg font-black text-[#071a36]">
                  <HomeText en="Infant Ages (1-4 years)" de="Alter der Kleinkinder (1–4 Jahre)" />
                </h3>

                <div className="grid gap-4 md:grid-cols-2">
                  {infantAges.map((_, index) => (
                    <div key={index}>
                      <select
                        value={
                          infantAgeValues[index] || ""
                        }
                        className={inputClass(
                          submitAttempted &&
                          !infantAgeValues[index]
                        )}
                        onChange={(e) => {
                          const updated = [
                            ...infantAgeValues,
                          ];

                          updated[index] =
                            e.target.value;

                          setInfantAgeValues(
                            updated
                          );
                        }}
                      >
                        <option value="">
                          {isPolish ? `Wybierz wiek małego dziecka ${index + 1}` : isGerman ? `Alter für Kleinkind ${index + 1} auswählen` : isFrench ? `Choisir l’âge du bébé ${index + 1}` : isRomanian ? `Alege vârsta bebelușului ${index + 1}` : isRussian ? `Выберите возраст малыша ${index + 1}` : `Select Infant ${index + 1} Age`}
                        </option>

                        <option value="1">
                          {isPolish ? "1 rok" : isGerman ? "1 Jahr" : isFrench ? "1 an" : isRomanian ? "1 an" : isRussian ? "1 год" : "1 year"}
                        </option>

                        <option value="2">
                          {isPolish ? "2 lata" : isGerman ? "2 Jahre" : isFrench ? "2 ans" : isRomanian ? "2 ani" : isRussian ? "2 года" : "2 years"}
                        </option>

                        <option value="3">
                          {isPolish ? "3 lata" : isGerman ? "3 Jahre" : isFrench ? "3 ans" : isRomanian ? "3 ani" : isRussian ? "3 года" : "3 years"}
                        </option>

                        <option value="4">
                          {isPolish ? "4 lata" : isGerman ? "4 Jahre" : isFrench ? "4 ans" : isRomanian ? "4 ani" : isRussian ? "4 года" : "4 years"}
                        </option>
                      </select>

                      {submitAttempted &&
                        !infantAgeValues[index] &&
                        errorText(
                          <HomeText en={`Select an age for Infant ${index + 1}`} de={`Bitte wählen Sie das Alter für Kleinkind ${index + 1} aus`} />
                        )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Total Guests */}
            <div className="mt-7 rounded-2xl border border-blue-100 bg-gradient-to-r from-blue-50 to-white p-5 shadow-[0_8px_25px_rgba(7,26,54,0.04)]">
              <p className="text-lg font-black text-[#071a36]">
                👥 <HomeText en="Total Guests" de="Gäste insgesamt" />: {totalGuests}
              </p>
            </div>

            {/* Booking Summary */}
            <div className="mt-5 rounded-[24px] border border-orange-200/70 bg-gradient-to-br from-orange-50 to-white p-6 shadow-[0_8px_25px_rgba(255,122,0,0.06)]">
              <div className="flex items-center justify-between gap-4">
                <h3 className="text-lg font-black text-orange-600">
                  💰 <HomeText en="Booking Summary" de="Buchungsübersicht" />
                </h3>

                <div className="rounded-full bg-orange-100 px-3 py-1 text-xs font-black uppercase tracking-wider text-orange-600">
                  <HomeText en="Live Total" de="Aktuelle Gesamtsumme" />
                </div>
              </div>

              <div className="mt-5 space-y-3 text-gray-700">
                <p className="font-bold">
                  <HomeText en="Adults" de="Erwachsene" />: {adults} × {formatCurrency(adultPrice)} = 
                  {formatCurrency(Number(adults) * adultPrice)}
                </p>

                <p className="font-bold">
                  <HomeText en="Children" de="Kinder" />: {children} × {formatCurrency(childPrice)} = 
                  {formatCurrency(Number(children) * childPrice)}
                </p>

                <p className="font-bold">
                  <HomeText en="Infants" de="Kleinkinder" />: {infants} × {formatCurrency(infantPrice)} = 
                  {formatCurrency(Number(infants) * infantPrice)}
                </p>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-orange-200 pt-5">
                <span className="text-sm font-bold uppercase tracking-wider text-gray-500">
                  <HomeText en="Total Price" de="Gesamtpreis" />
                </span>

                <span className="text-3xl font-black text-[#071a36]">
                  {formatCurrency(totalPrice)}
                </span>
              </div>
            </div>

            {/* Notes */}
            <div className="mb-8 mt-12 border-b border-gray-100 pb-8">
              <p className="mb-2 text-xs font-black uppercase tracking-[0.18em] text-orange-500">
                <HomeText en="Final Details" de="Abschließende Angaben" />
              </p>

              <h2 className="text-2xl font-black tracking-tight text-[#071a36]">
                <HomeText en="Additional Information" de="Zusätzliche Informationen" />
              </h2>
            </div>

            <label className={labelClass}>
              <HomeText en="Special Requests / Notes" de="Besondere Wünsche / Anmerkungen" />
            </label>

            <textarea
              rows={5}
              placeholder={isPolish ? "Dodatkowe życzenia / uwagi" : isGerman ? "Besondere Wünsche / Anmerkungen" : isFrench ? "Demandes particulières / remarques" : isRomanian ? "Solicitări speciale / note" : isRussian ? "Особые пожелания / примечания" : "Special requests / notes"}
              value={notes}
              onChange={(e) =>
                setNotes(e.target.value)
              }
              className={inputClass(false)}
            />

            {submitAttempted &&
              !isFormValid && (
                <p className="mt-4 rounded-2xl border border-red-100 bg-red-50 p-4 font-bold leading-6 text-red-700">
                  <HomeText en="Please fill in the required fields highlighted above before sending your request" de="Bitte füllen Sie vor dem Absenden alle oben markierten Pflichtfelder aus" />
                </p>
              )}

            <div className={`mt-6 rounded-2xl border p-4 ${submitAttempted && !termsAccepted ? "border-red-300 bg-red-50" : "border-slate-200 bg-slate-50"}`}>
              <label className="flex cursor-pointer items-start gap-3 text-sm leading-6 text-slate-700">
                <input
                  type="checkbox"
                  checked={termsAccepted}
                  onChange={(event) => setTermsAccepted(event.target.checked)}
                  className="mt-1 h-4 w-4 shrink-0 accent-[#071a36]"
                />
                <span>
                  {isPolish ? "Przeczytałem(-am) i akceptuję " : isGerman ? "Ich habe die " : isFrench ? "J’ai lu et j’accepte les " : isRomanian ? "Am citit și sunt de acord cu " : isRussian ? "Я прочитал(а) и принимаю " : isItalian ? "Ho letto e accetto i " : "I have read and agree to the "}
                  <Link href={locale === "en" ? "/booking-terms" : `/${locale}/booking-terms`} target="_blank" className="font-extrabold text-[#071a36] underline underline-offset-4 hover:text-orange-600">
                    {isPolish ? "Regulamin rezerwacji" : isGerman ? "Buchungsbedingungen" : isFrench ? "conditions de réservation" : isRomanian ? "termenii și condițiile de rezervare" : isRussian ? "условия бронирования" : isItalian ? "termini e condizioni di prenotazione" : "Booking Terms & Conditions"}
                  </Link>
                </span>
              </label>
              {submitAttempted && !termsAccepted && (
                <p className="mt-2 text-sm font-semibold text-red-600">
                  {isPolish ? "Zaakceptuj regulamin rezerwacji, aby kontynuować." : isGerman ? "Bitte akzeptieren Sie die Buchungsbedingungen." : isFrench ? "Veuillez accepter les conditions de réservation." : isRomanian ? "Vă rugăm să acceptați termenii rezervării." : isRussian ? "Пожалуйста, примите условия бронирования." : isItalian ? "Accetta i termini e le condizioni di prenotazione." : "Please accept the booking terms to continue."}
                </p>
              )}
            </div>

            {/* Submit */}
            <button
              type="button"
              onClick={handleSubmit}
              disabled={isSubmitting}
              className="mt-8 w-full rounded-2xl bg-[#071a36] py-5 text-lg font-black text-white shadow-[0_16px_35px_rgba(7,26,54,0.2)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#0b2548] hover:shadow-[0_20px_40px_rgba(7,26,54,0.26)] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isSubmitting
                ? <HomeText en="Saving Booking..." de="Buchung wird gespeichert..." />
                : <HomeText en="📱 Send Booking Request" de="📱 Buchungsanfrage senden" />}
            </button>
          </div>

          {/* SIDEBAR */}
          <div>
            <div className="sticky top-8 overflow-hidden rounded-[28px] border border-gray-200/80 bg-white shadow-[0_20px_60px_rgba(7,26,54,0.09)]">

              <div className="relative overflow-hidden bg-[#071a36] p-7">
                <div className="absolute -right-16 -top-16 h-40 w-40 rounded-full bg-orange-500/10 blur-2xl" />

                <div className="relative">
                  <p className="mb-2 text-xs font-black uppercase tracking-[0.18em] text-orange-400">
                    <HomeText en="Your Experience" de="Ihr Erlebnis" />
                  </p>

                  <h3 className="text-2xl font-black text-white">
                    <HomeText en="Tour Summary" de="Tourübersicht" />
                  </h3>

                  <p className="mt-2 text-sm text-blue-100/70">
                    <HomeText en="Everything you need for your booking" de="Alles, was Sie für Ihre Buchung benötigen" />
                  </p>
                </div>
              </div>

              <div className="space-y-4 p-6">

                <div className="rounded-2xl border border-blue-100 bg-blue-50/60 p-5">
                  <p className="text-xs font-black uppercase tracking-wider text-gray-500">
                    <HomeText en="Tour" de="Tour" />
                  </p>

                  <p className="mt-2 font-black leading-6 text-[#071a36]">
                    {displayTourName}
                  </p>
                </div>

                <div className="rounded-2xl border border-orange-100 bg-orange-50/70 p-5">
                  <p className="text-xs font-black uppercase tracking-wider text-gray-500">
                    <HomeText en="Price" de="Preis" />
                  </p>

                  <p className="mt-1 text-3xl font-black text-orange-500">
                    {formatCurrency(totalPrice)}
                  </p>
                </div>

                <div className="rounded-2xl border border-gray-100 bg-gray-50 p-5">
                  <p className="text-xs font-black uppercase tracking-wider text-gray-500">
                    <HomeText en="Total Guests" de="Gäste insgesamt" />
                  </p>

                  <p className="mt-1 text-3xl font-black text-[#071a36]">
                    {totalGuests}
                  </p>
                </div>

                <div className="rounded-2xl border border-emerald-100 bg-emerald-50/60 p-5">
                  <p className="text-xs font-black uppercase tracking-wider text-gray-500">
                    <HomeText en="Tour Type" de="Tourart" />
                  </p>

                  <p className="mt-2 font-black text-emerald-700">
                    {tourType}
                  </p>
                </div>

                <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-[0_8px_25px_rgba(7,26,54,0.04)]">
                  <p className="mb-4 text-xs font-black uppercase tracking-wider text-gray-500">
                    <HomeText en="Included" de="Inklusive" />
                  </p>

                  <ul className="space-y-3 font-semibold leading-6 text-gray-700">
                    {included.map(
                      (item, index) => (
                        <li
                          key={index}
                          className="flex items-start gap-2"
                        >
                          <span className="mt-0.5 text-sm">
                            ✅
                          </span>

                          <span>
                            {isPolish ? polishTourValue(item) : isFrench ? frenchTourValue(item) : isRomanian ? romanianTourValue(item) : isRussian ? russianTourValue(item) : item}
                          </span>
                        </li>
                      )
                    )}
                  </ul>
                </div>

                <div className="rounded-2xl border border-blue-100 bg-[#071a36] p-5 text-white">
                  <p className="text-sm font-black">
                    <HomeText en="Secure Booking" de="Sichere Buchung" />
                  </p>

                  <p className="mt-2 text-sm leading-6 text-blue-100/70">
                    <HomeText en="Your booking is saved securely before your WhatsApp request is sent" de="Ihre Buchung wird sicher gespeichert, bevor Ihre WhatsApp-Anfrage gesendet wird" />
                  </p>
                </div>

              </div>
            </div>
          </div>

        </div>
      </div>
    </main>
  );
}