"use client";

import { useEffect, useMemo, useRef, useState } from "react";

import { supabase } from "@/lib/supabase";
import HomeText from "@/app/components/HomeText";
import { frenchHomeText } from "@/lib/frenchHomeCopy";
import { romanianHomeText } from "@/lib/romanianHomeCopy";
import { russianHomeText } from "@/lib/russianHomeCopy";
import { romanianTourCopy, romanianTourValue } from "@/lib/romanianTourCopy";
import { frenchTourCopy, frenchTourValue } from "@/lib/frenchTourCopy";
import { russianTourCopy, russianTourValue } from "@/lib/russianTourCopy";
import { polishHomeText } from "@/lib/polishHomeCopy";
import { polishTourCopy, polishTourValue } from "@/lib/polishTourCopy";
import { useSiteLocale } from "@/app/components/LocaleProvider";

type PackageTour = {
  slug: string;
  name: string;
  category: string;
  image: string;
  duration: string;
  price: number;
  childPrice: number;
  estimatedTotal: number;
  day: number;
};

type PackageOption = {
  id: string;
  title: string;
  summary: string;
  totalCost: number;
  budget: number;
  remainingBudget: number;
  currency: "EUR" | "USD" | "GBP";
  activities: number;
  itinerary: {
    day: number;
    tours: PackageTour[];
  }[];
};

type BookingData = {
  package: PackageOption;
  adults: number;
  children: number;
  area: string;
  days: number;
  currency: "EUR" | "USD" | "GBP";
  budget: number;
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

const MONTH_NAMES = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

const WEEK_DAYS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
const GERMAN_MONTH_NAMES = [
  "Januar", "Februar", "März", "April", "Mai", "Juni",
  "Juli", "August", "September", "Oktober", "November", "Dezember",
];
const GERMAN_WEEK_DAYS = ["So", "Mo", "Di", "Mi", "Do", "Fr", "Sa"];
const FRENCH_MONTH_NAMES = ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"];
const FRENCH_WEEK_DAYS = ["Di", "Lu", "Ma", "Me", "Je", "Ve", "Sa"];
const ROMANIAN_MONTH_NAMES = ["ianuarie", "februarie", "martie", "aprilie", "mai", "iunie", "iulie", "august", "septembrie", "octombrie", "noiembrie", "decembrie"];
const ROMANIAN_WEEK_DAYS = ["Du", "Lu", "Ma", "Mi", "Jo", "Vi", "Sâ"];
const RUSSIAN_MONTH_NAMES = ["январь", "февраль", "март", "апрель", "май", "июнь", "июль", "август", "сентябрь", "октябрь", "ноябрь", "декабрь"];
const RUSSIAN_WEEK_DAYS = ["Вс", "Пн", "Вт", "Ср", "Чт", "Пт", "Сб"];

const parseDateInput = (value: string) => {
  if (!value) return null;

  const [year, month, day] = value.split("-").map(Number);

  return new Date(year, month - 1, day);
};

const toIsoDate = (date: Date) => {
  const yyyy = date.getFullYear();
  const mm = String(date.getMonth() + 1).padStart(2, "0");
  const dd = String(date.getDate()).padStart(2, "0");

  return `${yyyy}-${mm}-${dd}`;
};

const formatDateLabel = (value: string, isGerman = false, isFrench = false, isRomanian = false, isRussian = false, isPolish = false) => {
  if (!value) return isGerman ? "Wählen Sie Ihr Reisedatum" : isFrench ? "Choisissez la date de début de votre voyage" : isRomanian ? "Selectează data de început a călătoriei" : isRussian ? "Выберите дату начала поездки" : isPolish ? polishHomeText("Select your trip start date") : "Select your trip start date";

  const parsedDate = parseDateInput(value);

  if (!parsedDate) return isGerman ? "Wählen Sie Ihr Reisedatum" : isFrench ? "Choisissez la date de début de votre voyage" : isRomanian ? "Selectează data de început a călătoriei" : isRussian ? "Выберите дату начала поездки" : isPolish ? polishHomeText("Select your trip start date") : "Select your trip start date";

  return new Intl.DateTimeFormat(isGerman ? "de-DE" : isFrench ? "fr-FR" : isRomanian ? "ro-RO" : isRussian ? "ru-RU" : isPolish ? "pl-PL" : "en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(parsedDate);
};

export default function AITripBookingPage() {
  const { locale } = useSiteLocale();
  const isPolish = locale === "pl";
  const localizedHref = (path: string) => locale === "en" ? path : `/${locale}${path === "/" ? "" : path}`;
  const isGerman = locale === "de";
  const isFrench = locale === "fr";
  const isRomanian = locale === "ro";
  const isRussian = locale === "ru";
  const [booking, setBooking] = useState<BookingData | null>(null);
  const [loading, setLoading] = useState(true);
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
  const [childrenAgeValues, setChildrenAgeValues] = useState<string[]>([]);
  const [submitAttempted, setSubmitAttempted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Premium calendar state
  const [isDatePickerOpen, setIsDatePickerOpen] = useState(false);

  const datePickerRef = useRef<HTMLDivElement | null>(null);

  const [calendarMonth, setCalendarMonth] = useState(() => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);

    return new Date(
      tomorrow.getFullYear(),
      tomorrow.getMonth(),
      1,
    );
  });

  useEffect(() => {
    try {
      const stored = sessionStorage.getItem(
        "viaBlueAITripBooking",
      );

      if (!stored) {
        setBooking(null);
        return;
      }

      const parsed: BookingData = JSON.parse(stored);

      if (!parsed?.package) {
        setBooking(null);
        return;
      }

      setBooking(parsed);
    } catch (error) {
      console.error(
        "AI TRIP BOOKING LOAD ERROR:",
        error,
      );
      setBooking(null);
    } finally {
      setLoading(false);
    }
  }, []);

  const filteredNationalities = useMemo(() => {
    if (!nationality) {
      return [];
    }

    return nationalities
      .filter((item) =>
        item
          .toLowerCase()
          .includes(nationality.toLowerCase()),
      )
      .slice(0, 6);
  }, [nationality]);

  const filteredCountryCodes = useMemo(() => {
    if (!countrySearch) {
      return countryCodes;
    }

    return countryCodes.filter(
      (country) =>
        country.name
          .toLowerCase()
          .includes(countrySearch.toLowerCase()) ||
        country.dialCode.includes(countrySearch),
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

  // Premium calendar helpers
  const tomorrowDate = parseDateInput(tomorrowIso)!;

  const minCalendarMonth = new Date(
    tomorrowDate.getFullYear(),
    tomorrowDate.getMonth(),
    1,
  );

  const canGoPrev =
    calendarMonth.getFullYear() >
      minCalendarMonth.getFullYear() ||
    (calendarMonth.getFullYear() ===
      minCalendarMonth.getFullYear() &&
      calendarMonth.getMonth() >
        minCalendarMonth.getMonth());

  const calendarDays = useMemo(() => {
    const year = calendarMonth.getFullYear();
    const month = calendarMonth.getMonth();

    const firstDay = new Date(
      year,
      month,
      1,
    ).getDay();

    const daysInMonth = new Date(
      year,
      month + 1,
      0,
    ).getDate();

    const previousMonthDays = new Date(
      year,
      month,
      0,
    ).getDate();

    const days: {
      date: Date;
      currentMonth: boolean;
    }[] = [];

    for (let i = firstDay - 1; i >= 0; i--) {
      days.push({
        date: new Date(
          year,
          month - 1,
          previousMonthDays - i,
        ),
        currentMonth: false,
      });
    }

    for (
      let day = 1;
      day <= daysInMonth;
      day++
    ) {
      days.push({
        date: new Date(year, month, day),
        currentMonth: true,
      });
    }

    let nextDay = 1;

    while (days.length < 42) {
      days.push({
        date: new Date(
          year,
          month + 1,
          nextDay++,
        ),
        currentMonth: false,
      });
    }

    return days;
  }, [calendarMonth]);

  const goToPreviousMonth = () => {
    if (!canGoPrev) return;

    setCalendarMonth(
      new Date(
        calendarMonth.getFullYear(),
        calendarMonth.getMonth() - 1,
        1,
      ),
    );
  };

  const goToNextMonth = () => {
    setCalendarMonth(
      new Date(
        calendarMonth.getFullYear(),
        calendarMonth.getMonth() + 1,
        1,
      ),
    );
  };

  const handleDateSelect = (selectedDate: Date) => {
    if (selectedDate < tomorrowDate) {
      return;
    }

    setDate(toIsoDate(selectedDate));
    setIsDatePickerOpen(false);
  };

  useEffect(() => {
    if (!isDatePickerOpen) return;

    const handleClickOutside = (event: MouseEvent) => {
      if (
        datePickerRef.current &&
        !datePickerRef.current.contains(
          event.target as Node,
        )
      ) {
        setIsDatePickerOpen(false);
      }
    };

    document.addEventListener(
      "mousedown",
      handleClickOutside,
    );

    return () => {
      document.removeEventListener(
        "mousedown",
        handleClickOutside,
      );
    };
  }, [isDatePickerOpen]);

  if (!booking) {
    if (loading) {
      return (
        <main className="flex min-h-screen items-center justify-center bg-slate-50 px-6">
          <div className="text-center">
            <div className="mx-auto mb-5 h-10 w-10 animate-spin rounded-full border-4 border-slate-200 border-t-orange-500" />
            <p className="text-sm font-semibold text-gray-600">
              {isGerman ? "Ihre Reise wird vorbereitet..." : isFrench ? "Préparation de votre voyage…" : isRomanian ? "Călătoria ta este pregătită..." : isRussian ? "Подготавливаем вашу поездку..." : isPolish ? polishHomeText("Preparing your trip...") : "Preparing your trip..."}
            </p>
          </div>
        </main>
      );
    }

    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-50 px-6">
        <div className="w-full max-w-xl rounded-3xl bg-white p-8 text-center shadow-xl">
          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-orange-50">
            <span className="text-3xl">✈️</span>
          </div>

          <h1 className="text-2xl font-bold text-blue-950">
            {isGerman ? "Reisepaket nicht gefunden" : isFrench ? "Forfait de voyage introuvable" : isRomanian ? "Pachetul de călătorie nu a fost găsit" : isRussian ? "Пакет поездки не найден" : isPolish ? polishHomeText("Trip Package Not Found") : "Trip Package Not Found"}
          </h1>

          <p className="mt-3 text-gray-600">
            {isGerman
              ? "Das ausgewählte Reisepaket wurde nicht gefunden. Kehren Sie bitte zum KI-Reiseplaner zurück und erstellen Sie Ihr Paket erneut."
              : isFrench
              ? "Le forfait sélectionné est introuvable. Veuillez retourner au planificateur de voyage et créer à nouveau votre forfait."
              : isRussian ? "Выбранный пакет поездки не найден. Вернитесь к AI-планировщику и создайте пакет заново." : isPolish ? polishHomeText("Your selected trip package could not be found. Please return to the AI Trip Planner and create your package again.") : "Your selected trip package could not be found. Please return to the AI Trip Planner and create your package again."}
          </p>

          <a
            href={localizedHref("/ai-trip-planner")}
            className="mt-7 inline-flex rounded-xl bg-blue-950 px-6 py-3 font-semibold text-white transition hover:bg-blue-900"
          >
            {isGerman ? "Zurück zum KI-Reiseplaner" : isFrench ? "Retour au planificateur de voyage" : isRomanian ? "Înapoi la planificatorul de călătorie AI" : isRussian ? "Назад к планировщику поездки" : isPolish ? polishHomeText("Back to AI Trip Planner") : "Back to AI Trip Planner"}
          </a>
        </div>
      </main>
    );
  }

  const selectedPackage = booking.package;
  const adults = booking.adults;
  const children = booking.children;
  const totalGuests = adults + children;

  const childAges = Array.from(
    { length: children },
    (_, index) => index,
  );

  const isNameValid = name.trim().length >= 2;

  const isPhoneValid =
    phone.replace(/\D/g, "").length >= 6;

  const isEmailValid =
    EMAIL_REGEX.test(email.trim());

  const isDateValid =
    date.length > 0 && date >= tomorrowIso;

  const allChildAgesSet = childAges.every(
    (_, index) =>
      Boolean(childrenAgeValues[index]),
  );

  const isFormValid =
    isNameValid &&
    isPhoneValid &&
    isEmailValid &&
    isDateValid &&
    allChildAgesSet;

  const inputClass = (invalid: boolean) =>
    `w-full rounded-xl border bg-white p-4 text-gray-900 placeholder:text-gray-500 focus:outline-none ${
      invalid
        ? "border-red-400 focus:border-red-500"
        : "border-gray-300 focus:border-blue-500"
    }`;

  const labelClass =
    "mb-2 block font-bold text-blue-900";

  const errorText = (message: string) => (
    <p className="mt-1 text-sm font-bold text-red-600">
      {message}
    </p>
  );

  const formatPrice = (value: number) => {
    return new Intl.NumberFormat(isGerman ? "de-DE" : isFrench ? "fr-FR" : isRomanian ? "ro-RO" : isRussian ? "ru-RU" : isPolish ? "pl-PL" : "en-US", {
      minimumFractionDigits: 0,
      maximumFractionDigits: 2,
    }).format(value);
  };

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
      console.log("AI PACKAGE BOOKING START");
      console.log("====================================");

      let {
        data: { user },
        error: userError,
      } = await supabase.auth.getUser();

      console.log("CURRENT USER:", user);
      console.log("USER ERROR:", userError);

      if (userError) {
        console.error(
          "SUPABASE AUTH ERROR:",
          userError,
        );

        alert(
          (isGerman ? "Dein Konto konnte nicht überprüft werden. Bitte versuche es erneut." : isFrench ? "Impossible de vérifier votre compte. Veuillez réessayer." : isRomanian ? "Contul nu a putut fi verificat. Încearcă din nou." : isRussian ? "Не удалось проверить аккаунт. Попробуйте ещё раз." : isPolish ? polishHomeText("Unable to verify your account. Please try again.") : "Unable to verify your account. Please try again."),
        );

        return;
      }

      if (!user) {
        console.log(
          "NO USER FOUND — STARTING ANONYMOUS SESSION",
        );

        const {
          data: anonData,
          error: anonError,
        } = await supabase.auth.signInAnonymously();

        console.log(
          "ANONYMOUS USER:",
          anonData?.user,
        );

        console.log(
          "ANONYMOUS ERROR:",
          anonError,
        );

        if (anonError || !anonData.user) {
          console.error(
            "ANONYMOUS SIGN-IN FAILED:",
            anonError,
          );

          alert(
            (isGerman ? "Deine Buchungssitzung konnte nicht gestartet werden. Bitte versuche es erneut." : isFrench ? "Impossible de démarrer votre session de réservation. Veuillez réessayer." : isRomanian ? "Sesiunea de rezervare nu a putut fi pornită. Încearcă din nou." : isRussian ? "Не удалось начать сеанс бронирования. Попробуйте ещё раз." : isPolish ? polishHomeText("Unable to start your booking session. Please try again.") : "Unable to start your booking session. Please try again."),
          );

          return;
        }

        user = anonData.user;
      }

      const cleanPhone = phone.replace(/\D/g, "");

      const fullPhone =
        `${selectedCountry.dialCode} ${cleanPhone}`;

      const itinerary =
        selectedPackage.itinerary.map((day) => ({
          day: day.day,
          tours: day.tours.map((tour) => ({
            slug: tour.slug,
            name: tour.name,
            category: tour.category,
            duration: tour.duration,
            adult_price: tour.price,
            child_price: tour.childPrice,
            estimated_total: tour.estimatedTotal,
          })),
        }));

      const bookingData = {
        user_id: user.id,
        booking_type: "AI Trip Package",
        tour_name: selectedPackage.title,
        tour_date: date,
        guests: totalGuests,
        total_price: selectedPackage.totalCost,
        status: "pending",

        booking_details: {
          booking_source: "AI Trip Planner",
          package_id: selectedPackage.id,
          package_name: selectedPackage.title,
          package_summary: selectedPackage.summary,
          area: booking.area,
          duration_days: booking.days,
          currency: booking.currency,
          budget: booking.budget,
          remaining_budget:
            selectedPackage.remainingBudget,
          activities:
            selectedPackage.activities,
          itinerary,
          name: name.trim(),
          nationality:
            nationality.trim() || (isGerman ? "Nicht angegeben" : isFrench ? "Non précisé" : isRomanian ? "Nespecificat" : isRussian ? "Не указано" : isPolish ? polishHomeText("Not specified") : "Not specified"),
          email: email.trim(),
          phone: fullPhone,
          hotel:
            hotel.trim() || (isGerman ? "Nicht angegeben" : isFrench ? "Non précisé" : isRomanian ? "Nespecificat" : isRussian ? "Не указано" : isPolish ? polishHomeText("Not specified") : "Not specified"),
          room_number:
            roomNumber.trim() || (isGerman ? "Nicht angegeben" : isFrench ? "Non précisé" : isRomanian ? "Nespecificat" : isRussian ? "Не указано" : isPolish ? polishHomeText("Not specified") : "Not specified"),
          adults,
          children,
          children_ages:
            childrenAgeValues.filter(Boolean),
          notes: "",
        },
      };

      console.log(
        "AI PACKAGE BOOKING DATA:",
        bookingData,
      );

      const {
        error: bookingError,
      } = await supabase
        .from("bookings")
        .insert(bookingData);

      if (bookingError) {
        console.error(
          "====================================",
        );

        console.error(
          "AI PACKAGE BOOKING INSERT FAILED",
        );

        console.error(
          "FULL ERROR:",
          bookingError,
        );

        console.error(
          "MESSAGE:",
          bookingError.message,
        );

        console.error(
          "DETAILS:",
          bookingError.details,
        );

        console.error(
          "HINT:",
          bookingError.hint,
        );

        console.error(
          "CODE:",
          bookingError.code,
        );

        console.error(
          "====================================",
        );

        alert(
          (isGerman ? "Deine Buchung konnte nicht gespeichert werden. Bitte versuche es erneut." : isFrench ? "Votre réservation n’a pas pu être enregistrée. Veuillez réessayer." : isRomanian ? "Rezervarea nu a putut fi salvată. Încearcă din nou." : isRussian ? "Не удалось сохранить бронирование. Попробуйте ещё раз." : isPolish ? polishHomeText("Your booking could not be saved. Please try again.") : "Your booking could not be saved. Please try again."),
        );

        return;
      }

      console.log(
        "====================================",
      );

      console.log(
        "AI PACKAGE BOOKING SAVED SUCCESSFULLY",
      );

      console.log(
        "====================================",
      );

      const itineraryMessage =
        selectedPackage.itinerary
          .map((day) => {
            const tours = day.tours
              .map(
                (tour) =>
                  `• ${isPolish ? polishTourCopy(tour.slug, "name", tour.name) : isFrench ? frenchTourCopy(tour.slug, "name", tour.name) : isRomanian ? romanianTourCopy(tour.slug, "name", tour.name) : isRussian ? russianTourCopy(tour.slug, "name", tour.name) : tour.name} (${isPolish ? polishTourValue(tour.duration) : isFrench ? frenchTourValue(tour.duration) : isRomanian ? romanianTourValue(tour.duration) : isRussian ? russianTourValue(tour.duration) : tour.duration})`,
              )
              .join("\n");

            return `${isGerman ? "TAG" : isFrench ? "JOUR" : isRomanian ? "ZIUA" : isRussian ? "ДЕНЬ" : isPolish ? polishHomeText("DAY") : "DAY"} ${day.day}\n${tours}`;
          })
          .join("\n\n");

      const message = `🌴 ${isGerman ? "NEUE KI-REISEPAKETBUCHUNG" : isFrench ? "NOUVELLE RÉSERVATION DE VOYAGE IA" : isRomanian ? "REZERVARE NOUĂ PACHET DE CĂLĂTORIE AI" : isRussian ? "НОВОЕ БРОНИРОВАНИЕ ПАКЕТА ПОЕЗДКИ AI" : isPolish ? polishHomeText("NEW AI TRIP PACKAGE BOOKING") : "NEW AI TRIP PACKAGE BOOKING"}

🤖 ${isGerman ? "Buchungsquelle" : isFrench ? "Source de réservation" : isRomanian ? "Sursa rezervării" : isPolish ? polishHomeText("Booking Source") : "Booking Source"}: ${isGerman ? "KI-Reiseplaner" : isFrench ? "Planificateur de voyage IA" : isRomanian ? "Planificator de călătorie AI" : isRussian ? "Планировщик поездки AI" : isPolish ? polishHomeText("AI Trip Planner") : "AI Trip Planner"}

📦 ${isGerman ? "Paket" : isFrench ? "Forfait" : isPolish ? polishHomeText("Package") : "Package"}: ${isPolish ? polishTourValue(selectedPackage.title) : isFrench ? frenchHomeText(selectedPackage.title) : isRomanian ? romanianHomeText(selectedPackage.title) : isRussian ? russianHomeText(selectedPackage.title) : selectedPackage.title}

📝 ${isGerman ? "Paketbeschreibung" : isFrench ? "Description du forfait" : isRomanian ? "Descrierea pachetului" : isRussian ? "Описание пакета" : isPolish ? polishHomeText("Package Summary") : "Package Summary"}:

${isPolish ? polishTourValue(selectedPackage.summary) : isFrench ? frenchHomeText(selectedPackage.summary) : isRomanian ? romanianHomeText(selectedPackage.summary) : isRussian ? russianHomeText(selectedPackage.summary) : selectedPackage.summary}

📍 ${isGerman ? "Region" : isFrench ? "Région" : isRomanian ? "Zonă" : isRussian ? "Район" : isPolish ? polishHomeText("Area") : "Area"}: ${booking.area}

📅 ${isGerman ? "Reisebeginn" : isFrench ? "Date de début du voyage" : isRomanian ? "Data începerii călătoriei" : isRussian ? "Дата начала поездки" : isPolish ? polishHomeText("Trip Start Date") : "Trip Start Date"}: ${date}

🗓️ ${isGerman ? "Dauer" : isFrench ? "Durée" : isRomanian ? "Durată" : isRussian ? "Продолжительность" : isPolish ? polishHomeText("Duration") : "Duration"}: ${booking.days} ${isGerman ? "Tage" : isFrench ? "jours" : isRomanian ? "zile" : isRussian ? "дней" : isPolish ? polishHomeText("Days") : "Days"}

👨 ${isGerman ? "Erwachsene" : isFrench ? "Adultes" : isRomanian ? "Adulți" : isRussian ? "Взрослые" : isPolish ? polishHomeText("Adults") : "Adults"}: ${adults}

🧒 ${isGerman ? "Kinder" : isFrench ? "Enfants" : isRomanian ? "Copii" : isRussian ? "Дети" : isPolish ? polishHomeText("Children") : "Children"}: ${children}

👥 ${isGerman ? "Gäste insgesamt" : isFrench ? "Nombre total de voyageurs" : isRomanian ? "Număr total de persoane" : isRussian ? "Всего гостей" : isPolish ? polishHomeText("Total Guests") : "Total Guests"}: ${totalGuests}

🌍 ${isGerman ? "Nationalität" : isFrench ? "Nationalité" : isRomanian ? "Naționalitate" : isRussian ? "Гражданство" : isPolish ? polishHomeText("Nationality") : "Nationality"}: ${
        nationality.trim() || (isGerman ? "Nicht angegeben" : isFrench ? "Non précisé" : isRomanian ? "Nespecificat" : isRussian ? "Не указано" : isPolish ? polishHomeText("Not specified") : "Not specified")
      }

👤 ${isGerman ? "Vollständiger Name" : isFrench ? "Nom complet" : isRomanian ? "Nume complet" : isRussian ? "Полное имя" : isPolish ? polishHomeText("Full Name") : "Full Name"}: ${name.trim()}

✉️ ${isGerman ? "E-Mail" : isFrench ? "E-mail" : isRomanian ? "E-mail" : isRussian ? "Электронная почта" : isPolish ? polishHomeText("Email") : "Email"}: ${email.trim()}

📱 WhatsApp: ${fullPhone}

🏨 ${isGerman ? "Hotel" : isFrench ? "Hôtel" : isRomanian ? "Hotel" : isRussian ? "Отель" : isPolish ? polishHomeText("Hotel") : "Hotel"}: ${
        hotel.trim() || (isGerman ? "Nicht angegeben" : isFrench ? "Non précisé" : isRomanian ? "Nespecificat" : isRussian ? "Не указано" : isPolish ? polishHomeText("Not specified") : "Not specified")
      }

🚪 ${isGerman ? "Zimmernummer" : isFrench ? "Numéro de chambre" : isRomanian ? "Numărul camerei" : isRussian ? "Номер комнаты" : isPolish ? polishHomeText("Room Number") : "Room Number"}: ${
        roomNumber.trim() || (isGerman ? "Nicht angegeben" : isFrench ? "Non précisé" : isRomanian ? "Nespecificat" : isRussian ? "Не указано" : isPolish ? polishHomeText("Not specified") : "Not specified")
      }

💰 Budget: ${formatPrice(
        booking.budget,
      )} ${booking.currency}

💰 ${isGerman ? "Paketgesamtpreis" : isFrench ? "Prix total du forfait" : isRomanian ? "Prețul total al pachetului" : isRussian ? "Общая стоимость пакета" : isPolish ? polishHomeText("Package Total") : "Package Total"}: ${formatPrice(
        selectedPackage.totalCost,
      )} ${booking.currency}

💰 ${isGerman ? "Verbleibendes Budget" : isFrench ? "Budget restant" : isRomanian ? "Buget rămas" : isRussian ? "Оставшийся бюджет" : isPolish ? polishHomeText("Remaining Budget") : "Remaining Budget"}: ${formatPrice(
        selectedPackage.remainingBudget,
      )} ${booking.currency}

🎯 ${isGerman ? "Erlebnisse" : isFrench ? "Expériences" : isRomanian ? "Experiențe" : isRussian ? "Впечатления" : isPolish ? polishHomeText("Experiences") : "Experiences"}: ${
        selectedPackage.activities
      }

🧒 ${isGerman ? "Alter der Kinder" : isFrench ? "Âge des enfants" : isRomanian ? "Vârstele copiilor" : isRussian ? "Возраст детей" : isPolish ? polishHomeText("Children Ages") : "Children Ages"}:

${
  childrenAgeValues.filter(Boolean).join(", ") || "-"
}

🗺️ ${isGerman ? "REISEPLAN" : isFrench ? "ITINÉRAIRE" : isRomanian ? "ITINERAR" : isRussian ? "МАРШРУТ" : isPolish ? polishHomeText("ITINERARY") : "ITINERARY"}

${itineraryMessage}

📝 ${isGerman ? "Besondere Wünsche" : isFrench ? "Demandes particulières" : isRomanian ? "Solicitări speciale" : isRussian ? "Особые пожелания" : isPolish ? polishHomeText("Special Requests") : "Special Requests"}:

-

━━━━━━━━━━━━━━━━━━

${isGerman ? "Via Blue KI-Reiseplaner" : isFrench ? "Planificateur de voyage IA Via Blue" : isRomanian ? "Planificatorul de călătorie AI Via Blue" : isRussian ? "Планировщик поездки Via Blue" : isPolish ? polishHomeText("Via Blue AI Trip Planner") : "Via Blue AI Trip Planner"}

━━━━━━━━━━━━━━━━━━`;

      const whatsappUrl =
        `https://wa.me/201091920706?text=${encodeURIComponent(
          message,
        )}`;

      window.open(
        whatsappUrl,
        "_blank",
        "noopener,noreferrer",
      );

      alert(isGerman ? "Buchung erfolgreich gespeichert!" : isFrench ? "Réservation enregistrée avec succès !" : isRomanian ? "Rezervarea a fost salvată cu succes!" : isRussian ? "Бронирование успешно сохранено!" : isPolish ? polishHomeText("Booking saved successfully!") : "Booking saved successfully!");

      sessionStorage.removeItem(
        "viaBlueAITripBooking",
      );
    } catch (error) {
      console.error(
        "====================================",
      );

      console.error(
        "UNEXPECTED AI PACKAGE BOOKING ERROR",
      );

      console.error(error);

      console.error(
        "====================================",
      );

      const errorMessage =
        error instanceof Error
          ? error.message
          : "Unknown error";

      alert(
        `${isGerman ? "Ein Fehler ist aufgetreten." : isFrench ? "Une erreur s’est produite." : isRomanian ? "A apărut o eroare." : isRussian ? "Произошла ошибка." : isPolish ? polishHomeText("Something went wrong.") : "Something went wrong."}\n\n${errorMessage}`,
      );
    } finally {
      setIsSubmitting(false);

      console.log(
        "AI PACKAGE BOOKING END",
      );
    }
  };

  return (
    <main className="min-h-screen bg-slate-100 px-4 py-10">
      <div className="mx-auto max-w-7xl">
        {/* Header */}

        <div className="mb-8 overflow-hidden rounded-3xl bg-gradient-to-r from-blue-950 to-blue-800 text-white shadow-xl">
          <div className="p-8 md:p-12">
            <a
              href={localizedHref("/ai-trip-planner")}
              className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-white/70 transition hover:text-white"
            >
              <HomeText en="← Back to AI Trip Planner" de="← Zurück zum KI-Reiseplaner" />
            </a>

            <p className="font-bold uppercase tracking-wider text-orange-400">
              <HomeText en={isPolish ? polishTourValue(selectedPackage.title) : selectedPackage.title} de={selectedPackage.title} />
            </p>

            <h1 className="mt-2 text-4xl font-bold md:text-5xl">
              <HomeText en="Book Your AI-Crafted Trip" de="Buchen Sie Ihre KI-geplante Reise" />
            </h1>

            <p className="mt-4 max-w-3xl text-blue-100">
              <HomeText en="Your personalized itinerary is ready." de="Ihr persönlicher Reiseplan ist fertig." />
              <HomeText en="Complete your details below and our team will take care of the rest." de="Ergänzen Sie Ihre Angaben – unser Team kümmert sich um den Rest." />
            </p>
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          {/* FORM */}

          <div className="rounded-3xl bg-white p-8 shadow-lg lg:col-span-2">
            <h2 className="mb-2 text-2xl font-bold text-blue-900">
              <HomeText en="Guest Information" de="Gästeinformationen" />
            </h2>

            <p className="mb-8 text-sm text-gray-500">
              <HomeText en="Tell us who is traveling so we can prepare your booking correctly." de="Geben Sie an, wer reist, damit wir Ihre Buchung korrekt vorbereiten können." />
            </p>

            {/* Name + <HomeText en="Nationality" de="Nationalität" /> */}

            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <label className={labelClass}>
                  <HomeText en="Full Name *" de="Vollständiger Name *" />
                </label>

                <input
                  type="text"
                  placeholder={isGerman ? "Vollständiger Name *" : isFrench ? "Nom complet *" : isRomanian ? "Nume complet *" : isRussian ? "Полное имя *" : isPolish ? polishHomeText("Full Name *") : "Full Name *"}
                  value={name}
                  onChange={(event) =>
                    setName(event.target.value)
                  }
                  className={inputClass(
                    submitAttempted &&
                      !isNameValid,
                  )}
                />

                {submitAttempted &&
                  !isNameValid &&
                  errorText(
                    "Please enter the guest's full name.",
                  )}
              </div>

              <div className="relative">
                <label className={labelClass}>
                  <HomeText en="Nationality" de="Nationalität" />
                </label>

                <input
                  type="text"
                  placeholder={isGerman ? "Nationalität" : isFrench ? "Nationalité" : isRomanian ? "Naționalitate" : isRussian ? "Гражданство" : isPolish ? polishHomeText("Nationality") : "Nationality"}
                  value={nationality}
                  onChange={(event) => {
                    setNationality(
                      event.target.value,
                    );

                    setIsNationalityOpen(true);
                  }}
                  onFocus={() =>
                    setIsNationalityOpen(true)
                  }
                  onBlur={() =>
                    setTimeout(
                      () =>
                        setIsNationalityOpen(false),
                      150,
                    )
                  }
                  className={inputClass(false)}
                />

                {isNationalityOpen &&
                  filteredNationalities.length >
                    0 && (
                    <div className="absolute z-30 mt-1 w-full rounded-xl border bg-white shadow-lg">
                      {filteredNationalities.map(
                        (item) => (
                          <button
                            key={item}
                            type="button"
                            onMouseDown={(event) =>
                              event.preventDefault()
                            }
                            onClick={() => {
                              setNationality(item);
                              setIsNationalityOpen(
                                false,
                              );
                            }}
                            className="block w-full px-4 py-3 text-left text-gray-900 hover:bg-gray-100"
                          >
                            {item}
                          </button>
                        ),
                      )}
                    </div>
                  )}
              </div>
            </div>

            {/* Email + Phone */}

            <div className="mt-4 grid gap-4 md:grid-cols-2">
              <div>
                <label className={labelClass}>
                  <HomeText en="Email *" de="E-Mail *" />
                </label>

                <input
                  type="email"
                  placeholder={isGerman ? "E-Mail *" : isFrench ? "E-mail *" : isRomanian ? "E-mail *" : isRussian ? "Электронная почта *" : isPolish ? polishHomeText("Email *") : "Email *"}
                  value={email}
                  onChange={(event) =>
                    setEmail(event.target.value)
                  }
                  className={inputClass(
                    submitAttempted &&
                      !isEmailValid,
                  )}
                />

                {submitAttempted &&
                  !isEmailValid &&
                  errorText(
                    "Please enter a valid email address.",
                  )}
              </div>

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
                          (value) => !value,
                        )
                      }
                      className="flex h-full items-center gap-2 rounded-xl border border-gray-300 bg-white px-3 py-4 text-gray-900"
                    >
                      <FlagIcon
                        iso={selectedCountry.iso}
                        name={selectedCountry.name}
                      />

                      <span className="font-bold">
                        {selectedCountry.dialCode}
                      </span>

                      <span className="text-xs">
                        ▾
                      </span>
                    </button>

                    {isCountryOpen && (
                      <div className="absolute left-0 top-full z-40 mt-1 w-72 rounded-xl border bg-white shadow-xl">
                        <input
                          type="text"
                          placeholder={isGerman ? "Land suchen..." : isFrench ? "Rechercher un pays..." : isRomanian ? "Caută țara..." : isRussian ? "Поиск страны..." : isPolish ? polishHomeText("Search country...") : "Search country..."}
                          value={countrySearch}
                          onChange={(event) =>
                            setCountrySearch(
                              event.target.value,
                            )
                          }
                          className="w-full border-b border-gray-200 p-3 text-gray-900 focus:outline-none"
                          autoFocus
                        />

                        <div className="max-h-64 overflow-y-auto">
                          {filteredCountryCodes.map(
                            (country) => (
                              <button
                                key={country.name}
                                type="button"
                                onMouseDown={(
                                  event,
                                ) =>
                                  event.preventDefault()
                                }
                                onClick={() => {
                                  setSelectedCountry(
                                    country,
                                  );

                                  setIsCountryOpen(
                                    false,
                                  );

                                  setCountrySearch(
                                    "",
                                  );
                                }}
                                className="flex w-full items-center gap-3 px-4 py-3 text-left text-gray-900 hover:bg-gray-100"
                              >
                                <FlagIcon
                                  iso={country.iso}
                                  name={
                                    country.name
                                  }
                                />

                                <span className="flex-1">
                                  {country.name}
                                </span>

                                <span className="font-bold text-gray-500">
                                  {country.dialCode}
                                </span>
                              </button>
                            ),
                          )}
                        </div>
                      </div>
                    )}
                  </div>

                  <input
                    type="tel"
                    placeholder={isGerman ? "Telefonnummer" : isFrench ? "Numéro" : isRomanian ? "Număr de telefon" : isRussian ? "Номер телефона" : isPolish ? polishHomeText("Number") : "Number"}
                    value={phone}
                    onChange={(event) =>
                      setPhone(
                        event.target.value,
                      )
                    }
                    className={
                      inputClass(
                        submitAttempted &&
                          !isPhoneValid,
                      ) + " flex-1"
                    }
                  />
                </div>

                {submitAttempted &&
                  !isPhoneValid &&
                  errorText(
                    "Please enter a valid number (at least 6 digits).",
                  )}
              </div>
            </div>

            {/* Hotel */}

            <h2 className="mb-6 mt-10 text-2xl font-bold text-blue-900">
              <HomeText en="Hotel Information" de="Hotelinformationen" />
            </h2>

            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <label className={labelClass}>
                  <HomeText en="Hotel Name" de="Hotelname" />
                </label>

                <input
                  type="text"
                  placeholder={isGerman ? "Hotelname" : isFrench ? "Nom de l’hôtel" : isRomanian ? "Numele hotelului" : isRussian ? "Название отеля" : isPolish ? polishHomeText("Hotel Name") : "Hotel Name"}
                  value={hotel}
                  onChange={(event) =>
                    setHotel(
                      event.target.value,
                    )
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
                  placeholder={isGerman ? "Zimmernummer" : isFrench ? "Numéro de chambre" : isRomanian ? "Numărul camerei" : isRussian ? "Номер комнаты" : isPolish ? polishHomeText("Room Number") : "Room Number"}
                  value={roomNumber}
                  onChange={(event) =>
                    setRoomNumber(
                      event.target.value,
                    )
                  }
                  className={inputClass(false)}
                />
              </div>
            </div>

            {/* <HomeText en="Trip Information" de="Reiseinformationen" /> */}

            <h2 className="mb-6 mt-10 text-2xl font-bold text-blue-900">
              <HomeText en="Trip Information" de="Reiseinformationen" />
            </h2>

            <label className={labelClass}>
              <HomeText en="Trip Start Date *" de="Reisebeginn *" />
            </label>

            {/* PREMIUM DATE PICKER */}

            <div
              ref={datePickerRef}
              className="relative"
            >
              <div
                className={`group relative overflow-visible rounded-2xl border bg-white transition-all duration-200 ${
                  submitAttempted && !isDateValid
                    ? "border-red-400"
                    : "border-gray-200"
                }`}
              >
                <div className="flex items-center gap-4 px-5 py-4">
                  {/* Calendar Icon */}

                  <div
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-orange-500 transition-all duration-200 ${
                      isDatePickerOpen
                        ? "bg-orange-500 text-white"
                        : ""
                    }`}
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      className="h-6 w-6"
                      aria-hidden="true"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M7 3v3M17 3v3M4 9h16M6 5h12a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Z"
                      />

                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M8 13h.01M12 13h.01M16 13h.01M8 17h.01M12 17h.01M16 17h.01"
                      />
                    </svg>
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-semibold uppercase tracking-[0.12em] text-gray-400">
                      <HomeText en="When are you traveling?" de="Wann reisen Sie?" />
                    </p>

                    {/* Date trigger */}

                    <button
                      type="button"
                      onClick={() =>
                        setIsDatePickerOpen(
                          (value) => !value,
                        )
                      }
                      className="mt-1 flex w-full items-center justify-between border-0 bg-transparent p-0 text-left outline-none"
                    >
                      <span
                        className={`text-base font-bold ${
                          date
                            ? "text-blue-950"
                            : "text-gray-400"
                        }`}
                      >
                        {formatDateLabel(date, isGerman, isFrench, isRomanian, isRussian, isPolish)}
                      </span>

                      <svg
                        viewBox="0 0 20 20"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        className={`mr-1 h-4 w-4 text-gray-400 transition-transform duration-200 ${
                          isDatePickerOpen
                            ? "rotate-90"
                            : ""
                        }`}
                        aria-hidden="true"
                      >
                        <path
                          d="M7 4l5 6-5 6"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </button>
                  </div>

                  {/* Arrow */}

                  <div className="hidden h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gray-50 text-gray-500 sm:flex">
                    <svg
                      viewBox="0 0 20 20"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      className={`h-4 w-4 transition-transform duration-200 ${
                        isDatePickerOpen
                          ? "rotate-90"
                          : ""
                      }`}
                      aria-hidden="true"
                    >
                      <path
                        d="M7 4l5 6-5 6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                </div>

                {/* PREMIUM CALENDAR POPUP */}

                {isDatePickerOpen && (
                  <div className="absolute left-0 right-0 top-full z-50 mt-3 overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-[0_25px_70px_rgba(4,20,47,0.18)] md:w-[390px]">
                    {/* Calendar Header */}

                    <div className="bg-blue-950 px-5 py-5">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-orange-400">
                            <HomeText en="Trip Date" de="Reisedatum" />
                          </p>

                          <p className="mt-1 text-xl font-bold text-white">
                            {
                              (isGerman ? GERMAN_MONTH_NAMES : isFrench ? FRENCH_MONTH_NAMES : isRomanian ? ROMANIAN_MONTH_NAMES : isRussian ? RUSSIAN_MONTH_NAMES : MONTH_NAMES)[
                                calendarMonth.getMonth()
                              ]
                            }{" "}
                            {calendarMonth.getFullYear()}
                          </p>
                        </div>

                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={
                              goToPreviousMonth
                            }
                            disabled={!canGoPrev}
                            aria-label={isGerman ? "Vorheriger Monat" : isFrench ? "Mois précédent" : isRomanian ? "Luna precedentă" : isRussian ? "Предыдущий месяц" : isPolish ? polishHomeText("Previous month") : "Previous month"}
                            className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white transition-all duration-200 hover:border-orange-400/50 hover:bg-orange-500 disabled:cursor-not-allowed disabled:opacity-30"
                          >
                            <svg
                              viewBox="0 0 20 20"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="1.8"
                              className="h-4 w-4"
                            >
                              <path
                                d="M12 4l-6 6 6 6"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            </svg>
                          </button>

                          <button
                            type="button"
                            onClick={
                              goToNextMonth
                            }
                            aria-label={isGerman ? "Nächster Monat" : isFrench ? "Mois suivant" : isRomanian ? "Luna următoare" : isRussian ? "Следующий месяц" : isPolish ? polishHomeText("Next month") : "Next month"}
                            className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white transition-all duration-200 hover:border-orange-400/50 hover:bg-orange-500"
                          >
                            <svg
                              viewBox="0 0 20 20"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="1.8"
                              className="h-4 w-4"
                            >
                              <path
                                d="M8 4l6 6-6 6"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            </svg>
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Calendar Body */}

                    <div className="p-5">
                      {/* Week Days */}

                      <div className="mb-2 grid grid-cols-7">
                        {WEEK_DAYS.map(
                          (day, index) => (
                            <div
                              key={day}
                              className="py-2 text-center text-[11px] font-bold uppercase tracking-wide text-gray-400"
                            >
                              {isGerman ? GERMAN_WEEK_DAYS[index] : isFrench ? FRENCH_WEEK_DAYS[index] : isRomanian ? ROMANIAN_WEEK_DAYS[index] : isRussian ? RUSSIAN_WEEK_DAYS[index] : day}
                            </div>
                          ),
                        )}
                      </div>

                      {/* Days Grid */}

                      <div className="grid grid-cols-7 gap-1.5">
                        {calendarDays.map(
                          (
                            {
                              date: day,
                              currentMonth,
                            },
                            index,
                          ) => {
                            const iso =
                              toIsoDate(day);

                            const disabled =
                              day < tomorrowDate;

                            const selected =
                              iso === date;

                            const today =
                              iso ===
                              toIsoDate(
                                new Date(),
                              );

                            return (
                              <button
                                key={`${iso}-${index}`}
                                type="button"
                                disabled={disabled}
                                onClick={() =>
                                  handleDateSelect(
                                    day,
                                  )
                                }
                                className={`
                                  relative flex h-10 w-full items-center justify-center rounded-xl text-sm font-semibold transition-all duration-200
                                  ${
                                    selected
                                      ? "bg-orange-500 text-white shadow-[0_6px_18px_rgba(249,115,22,0.35)]"
                                      : disabled
                                        ? "cursor-not-allowed text-gray-200"
                                        : currentMonth
                                          ? "text-blue-950 hover:bg-orange-50 hover:text-orange-600"
                                          : "text-gray-300 hover:bg-gray-50"
                                  }
                                  ${
                                    today &&
                                    !selected &&
                                    !disabled
                                      ? "ring-1 ring-orange-400"
                                      : ""
                                  }
                                `}
                              >
                                {day.getDate()}

                                {today &&
                                  !selected &&
                                  !disabled && (
                                    <span className="absolute bottom-1 h-1 w-1 rounded-full bg-orange-500" />
                                  )}
                              </button>
                            );
                          },
                        )}
                      </div>
                    </div>

                    {/* Calendar Footer */}

                    <div className="border-t border-gray-100 bg-gray-50/70 px-5 py-3">
                      <div className="flex items-center gap-2 text-xs font-medium text-gray-400">
                        <span className="h-1.5 w-1.5 rounded-full bg-orange-500" />

                        <HomeText en="Select the first day of your trip" de="Wählen Sie den ersten Reisetag" />
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            <p className="mt-2 flex items-center gap-2 text-xs text-gray-400">
              <span className="h-1.5 w-1.5 rounded-full bg-orange-500" />
              <HomeText en="Select the first day of your trip" de="Wählen Sie den ersten Reisetag" />
            </p>

            {submitAttempted &&
              !isDateValid &&
              errorText(
                "Please select a valid trip start date from tomorrow onward.",
              )}

            {/* <HomeText en="Travelers" de="Reisende" /> */}

            <h2 className="mb-6 mt-10 text-2xl font-bold text-blue-900">
              <HomeText en="Travelers" de="Reisende" />
            </h2>

            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-xl bg-blue-50 p-5">
                <p className="text-sm font-bold text-gray-500">
                  <HomeText en="Adults" de="Erwachsene" />
                </p>

                <p className="mt-1 text-2xl font-bold text-blue-900">
                  {adults}
                </p>
              </div>

              <div className="rounded-xl bg-orange-50 p-5">
                <p className="text-sm font-bold text-gray-500">
                  <HomeText en="Children" de="Kinder" />
                </p>

                <p className="mt-1 text-2xl font-bold text-orange-600">
                  {children}
                </p>
              </div>
            </div>

            {/* <HomeText en="Children" de="Kinder" /> Ages */}

            {childAges.length > 0 && (
              <div className="mt-6">
                <h3 className="mb-4 text-lg font-bold text-blue-900">
                  <HomeText en="Children ages (5–10 years)" de="Alter der Kinder (5–10 Jahre)" />
                </h3>

                <div className="grid gap-4 md:grid-cols-2">
                  {childAges.map(
                    (_, index) => (
                      <div key={index}>
                        <select
                          value={
                            childrenAgeValues[
                              index
                            ] || ""
                          }
                          className={inputClass(
                            submitAttempted &&
                              !childrenAgeValues[
                                index
                              ],
                          )}
                          onChange={(event) => {
                            const updated = [
                              ...childrenAgeValues,
                            ];

                            updated[index] =
                              event.target.value;

                            setChildrenAgeValues(
                              updated,
                            );
                          }}
                        >
                          <option value="">
                            {isGerman ? `Alter für Kind ${index + 1} auswählen` : isFrench ? `Choisir l’âge de l’enfant ${index + 1}` : isRomanian ? `Alege vârsta copilului ${index + 1}` : isRussian ? `Выберите возраст ребёнка ${index + 1}` : `Select Child ${index + 1} Age`}
                          </option>

                          <option value="5">
                            {isGerman ? "5 Jahre" : isFrench ? "5 ans" : isRomanian ? "5 ani" : isRussian ? "5 лет" : isPolish ? polishHomeText("5 years") : "5 years"}
                          </option>

                          <option value="6">
                            {isGerman ? "6 Jahre" : isFrench ? "6 ans" : isRomanian ? "6 ani" : isRussian ? "6 лет" : isPolish ? polishHomeText("6 years") : "6 years"}
                          </option>

                          <option value="7">
                            {isGerman ? "7 Jahre" : isFrench ? "7 ans" : isRomanian ? "7 ani" : isRussian ? "7 лет" : isPolish ? polishHomeText("7 years") : "7 years"}
                          </option>

                          <option value="8">
                            {isGerman ? "8 Jahre" : isFrench ? "8 ans" : isRomanian ? "8 ani" : isRussian ? "8 лет" : isPolish ? polishHomeText("8 years") : "8 years"}
                          </option>

                          <option value="9">
                            {isGerman ? "9 Jahre" : isFrench ? "9 ans" : isRomanian ? "9 ani" : isRussian ? "9 лет" : isPolish ? polishHomeText("9 years") : "9 years"}
                          </option>

                          <option value="10">
                            {isGerman ? "10 Jahre" : isFrench ? "10 ans" : isRomanian ? "10 ani" : isRussian ? "10 лет" : isPolish ? polishHomeText("10 years") : "10 years"}
                          </option>
                        </select>

                        {submitAttempted &&
                          !childrenAgeValues[
                            index
                          ] &&
                          errorText(
                            isGerman
                              ? `Bitte wählen Sie das Alter für Kind ${index + 1} aus.`
                              : `Select an age for Child ${index + 1}.`,
                          )}
                      </div>
                    ),
                  )}
                </div>
              </div>
            )}

            {/* <HomeText en="Total Guests" de="Gäste insgesamt" /> */}

            <div className="mt-6 flex items-center gap-4 rounded-2xl bg-blue-50 p-5">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white text-blue-950 shadow-sm">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  className="h-6 w-6"
                  aria-hidden="true"
                >
                  <circle
                    cx="9"
                    cy="8"
                    r="3"
                  />

                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M3.5 20c.4-3.1 2.3-5 5.5-5s5.1 1.9 5.5 5"
                  />

                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M16 11a2.5 2.5 0 1 0 0-5"
                  />

                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M16.5 15c2.1.1 3.6 1.7 4 4"
                  />
                </svg>
              </div>

              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-gray-500">
                  <HomeText en="Total Guests" de="Gäste insgesamt" />
                </p>

                <p className="mt-1 text-xl font-bold text-blue-900">
                  {totalGuests}
                </p>
              </div>
            </div>

            {/* Special Requests */}

            <h2 className="mb-6 mt-10 text-2xl font-bold text-blue-900">
              <HomeText en="Additional Information" de="Zusätzliche Informationen" />
            </h2>

            <label className={labelClass}>
              <HomeText en="Special Requests / Notes" de="Besondere Wünsche / Hinweise" />
            </label>

            <textarea
              rows={3}
              placeholder={isGerman ? "Besondere Wünsche / Hinweise" : isFrench ? "Demandes particulières / remarques" : isRomanian ? "Solicitări speciale / note" : isRussian ? "Особые пожелания / примечания" : isPolish ? polishHomeText("Special Requests / Notes") : "Special Requests / Notes"}
              className={inputClass(false)}
            />

            {/* Validation */}

            {submitAttempted &&
              !isFormValid && (
                <p className="mt-4 rounded-xl bg-red-50 p-4 font-bold text-red-700">
                  <HomeText en="Please fill in the required fields highlighted above before sending your request." de="Bitte füllen Sie vor dem Absenden alle oben markierten Pflichtfelder aus." />
                </p>
              )}

            {/* Submit */}

            <button
              type="button"
              onClick={handleSubmit}
              disabled={isSubmitting}
              className="mt-8 w-full rounded-2xl bg-green-600 py-5 text-lg font-bold text-white transition hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isSubmitting
                ? "Saving Booking..."
                : " Send Booking Request"}
            </button>
          </div>

          {/* SIDEBAR */}

          <div>
            <div className="sticky top-8 overflow-hidden rounded-3xl bg-white shadow-lg">
              {/* Package Header */}

              <div className="bg-blue-950 p-7 text-white">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-orange-400">
                  <HomeText en="Selected Package" de="Ausgewähltes Paket" />
                </p>

                <h3 className="mt-2 text-2xl font-bold">
                  <HomeText en={selectedPackage.title} de={selectedPackage.title} />
                </h3>

                <p className="mt-3 text-sm leading-6 text-blue-100">
                  {isPolish ? polishTourValue(selectedPackage.summary) : selectedPackage.summary}
                </p>
              </div>

              <div className="p-7">
                {/* Basic Details */}

                <div className="grid gap-3">
                  <div className="rounded-xl bg-blue-50 p-4">
                    <p className="text-xs font-bold uppercase tracking-wider text-gray-500">
                      <HomeText en="Area" de="Region" />
                    </p>

                    <p className="mt-1 font-bold text-blue-900">
                      {booking.area}
                    </p>
                  </div>

                  <div className="rounded-xl bg-gray-50 p-4">
                    <p className="text-xs font-bold uppercase tracking-wider text-gray-500">
                      <HomeText en="Duration" de="Dauer" />
                    </p>

                    <p className="mt-1 font-bold text-blue-900">
                      {booking.days} Days
                    </p>
                  </div>

                  <div className="rounded-xl bg-gray-50 p-4">
                    <p className="text-xs font-bold uppercase tracking-wider text-gray-500">
                      <HomeText en="Travelers" de="Reisende" />
                    </p>

                    <p className="mt-1 font-bold text-blue-900">
                      {adults} <HomeText en="Adults" de="Erwachsene" />
                      {children > 0
                        ? ` · ${children} ${isGerman ? "Kinder" : isFrench ? "enfants" : isRomanian ? "copii" : isRussian ? "детей" : isPolish ? polishHomeText("Children") : "Children"}`
                        : ""}
                    </p>
                  </div>
                </div>

                {/* Itinerary */}

                <h3 className="mb-5 mt-8 text-xl font-bold text-blue-900">
                  <HomeText en="Your Itinerary" de="Ihr Reiseplan" />
                </h3>

                <div className="space-y-6">
                  {selectedPackage.itinerary.map(
                    (day) => (
                      <div key={day.day}>
                        <div className="mb-3 flex items-center gap-3">
                          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-orange-50 text-sm font-bold text-orange-500">
                            {day.day}
                          </div>

                          <div>
                            <p className="text-sm font-bold text-blue-950">
                              Day {day.day}
                            </p>

                            <p className="text-xs text-gray-500">
                              {day.tours.length} experience
                              {day.tours.length !==
                              1
                                ? "s"
                                : ""}
                            </p>
                          </div>
                        </div>

                        <div className="space-y-3 pl-12">
                          {day.tours.map(
                            (tour) => (
                              <div
                                key={tour.slug}
                                className="rounded-2xl border border-gray-100 bg-slate-50 p-4"
                              >
                                <p className="font-bold text-gray-900">
                                  {isPolish ? polishTourCopy(tour.slug, "name", tour.name) : isFrench ? frenchTourCopy(tour.slug, "name", tour.name) : isRomanian ? romanianTourCopy(tour.slug, "name", tour.name) : isRussian ? russianTourCopy(tour.slug, "name", tour.name) : tour.name}
                                </p>

                                <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-gray-500">
                                  <span>
                                    {tour.duration}
                                  </span>
                                </div>
                              </div>
                            ),
                          )}
                        </div>
                      </div>
                    ),
                  )}
                </div>

                {/* Price */}

                <div className="mt-8 border-t border-gray-100 pt-6">
                  <p className="text-xs font-bold uppercase tracking-wider text-gray-400">
                    <HomeText en="Package Total" de="Paketgesamtpreis" />
                  </p>

                  <p className="mt-1 text-3xl font-bold text-orange-500">
                    {formatPrice(
                      selectedPackage.totalCost,
                    )}{" "}
                    {booking.currency}
                  </p>

                  {selectedPackage.remainingBudget >
                    0 && (
                    <p className="mt-2 text-sm font-bold text-green-600">
                      {formatPrice(
                        selectedPackage.remainingBudget,
                      )}{" "}
                      {booking.currency} under budget
                    </p>
                  )}
                </div>

                {/* Trust */}

                <div className="mt-6 rounded-2xl bg-green-50 p-4">
                  <p className="text-sm font-bold text-green-700">
                    ✓ Real Via Blue Experiences
                  </p>

                  <p className="mt-1 text-xs leading-5 text-gray-600">
                    <HomeText en="Your package contains real" de="Ihr Paket enthält echte" />
                    experiences selected from the Via
                    Blue tour inventory.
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