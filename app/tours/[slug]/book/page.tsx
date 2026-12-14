"use client";

import { supabase } from "@/lib/supabase";

import { useEffect, useMemo, useState } from "react";

import { useParams, notFound } from "next/navigation";

import { tours } from "@/data/tours";
import BookingSuccessModal from "@/app/components/BookingSuccessModal";
import PassportUploadSection from "@/app/components/PassportUploadSection";
import GuideLanguageSelect from "@/app/components/GuideLanguageSelect";
import HomeText from "@/app/components/HomeText";
import { useCurrency } from "@/app/components/CurrencyProvider";
import { germanTourCopy } from "@/lib/germanTourCopy";
import { frenchTourCopy } from "@/lib/frenchTourCopy";
import { frenchHomeText } from "@/lib/frenchHomeCopy";
import { romanianHomeText } from "@/lib/romanianHomeCopy";
import { romanianTourCopy } from "@/lib/romanianTourCopy";
import { russianHomeText } from "@/lib/russianHomeCopy";
import { russianTourCopy } from "@/lib/russianTourCopy";
import { italianTourCopy } from "@/lib/italianTourCopy";
import { italianHomeText } from "@/lib/italianHomeCopy";
import { polishHomeText } from "@/lib/polishHomeCopy";
import { polishTourCopy } from "@/lib/polishTourCopy";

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


const EMAIL_REGEX = /^(?!.*\.\.)[a-zA-Z0-9](?:[a-zA-Z0-9.]{4,28}[a-zA-Z0-9])@gmail\.com$/i;

export default function BookingPage() {
  const { currency, formatCurrency, rate } = useCurrency();
  const [isGerman, setIsGerman] = useState(false);
  const [isFrench, setIsFrench] = useState(false);
  const [isRomanian, setIsRomanian] = useState(false);
  const [isRussian, setIsRussian] = useState(false);
  const [isItalian, setIsItalian] = useState(false);
  const [isPolish, setIsPolish] = useState(false);

  useEffect(() => {
    const syncLanguage = () => { const language = window.localStorage.getItem("via-blue-language") || document.cookie.split("; ").find((item) => item.startsWith("via-blue-language="))?.split("=")[1] || "en"; setIsGerman(language === "de"); setIsFrench(language === "fr"); setIsRomanian(language === "ro"); setIsRussian(language === "ru"); setIsItalian(language === "it"); setIsPolish(language === "pl"); };
    syncLanguage();
    window.addEventListener("via-blue-language-change", syncLanguage);
    return () => window.removeEventListener("via-blue-language-change", syncLanguage);
  }, []);
  const params = useParams();

  const slug = Array.isArray(params.slug)
    ? params.slug[0]
    : params.slug;

  const baseTour = tours[slug as keyof typeof tours];
  const [catalogLoaded, setCatalogLoaded] = useState(false);
  const [tourOverride, setTourOverride] = useState<{
    name?: string;
    description?: string;
    image?: string;
    price?: number;
    childPrice?: number;
    infantPrice?: number;
    available?: boolean;
    category?: string;
    pricingOptions?: {
      vehicleOptions?: NonNullable<(typeof tours)[keyof typeof tours]["vehicleOptions"]>;
      cairoOptions?: NonNullable<(typeof tours)[keyof typeof tours]["cairoOptions"]>;
    };
  }>({});

  useEffect(() => {
    let cancelled = false;
    fetch("/api/tour-catalog", { cache: "no-store" })
      .then((response) => response.ok ? response.json() : null)
      .then((payload) => {
        if (!cancelled && slug && payload?.overrides?.[slug]) {
          setTourOverride(payload.overrides[slug]);
        }
      })
      .catch(() => undefined)
      .finally(() => {
        if (!cancelled) setCatalogLoaded(true);
      });
    return () => { cancelled = true; };
  }, [slug]);

  const tour = baseTour
    ? { ...baseTour, ...tourOverride, ...(tourOverride.pricingOptions?.vehicleOptions ? { vehicleOptions: tourOverride.pricingOptions.vehicleOptions } : {}), ...(tourOverride.pricingOptions?.cairoOptions ? { cairoOptions: tourOverride.pricingOptions.cairoOptions } : {}) }
    : !baseTour
      ? {
          slug: String(slug),
          name: tourOverride.name || String(slug),
          destination: "hurghada" as const,
          category: "islands-boat-trips" as const,
          image: tourOverride.image || "/images/via-blue-hero.webp",
          gallery: [tourOverride.image || "/images/via-blue-hero.webp"],
          description: tourOverride.description || "",
          overview: tourOverride.description || "",
          duration: "To be confirmed",
          pickup: "Hotel pickup",
          schedule: "To be confirmed",
          program: [],
          highlights: [],
          included: [],
          excluded: [],
          notes: [],
          vehicleOptions: undefined,
          cairoOptions: undefined,
          price: tourOverride.price ?? 0,
          childPrice: tourOverride.childPrice ?? 0,
          infantPrice: tourOverride.infantPrice ?? 0,
          badge: "New Experience",
          available: tourOverride.available ?? true,
          type: tourOverride.category,
          seo: { title: tourOverride.name || String(slug), description: tourOverride.description || "", keywords: [] },
        }
      : undefined;

  if (!tour) {
    notFound();
  }

  const [name, setName] = useState("");
  const [nationality, setNationality] = useState("");
  const [isNationalityOpen, setIsNationalityOpen] = useState(false);

  const [selectedCountry, setSelectedCountry] = useState(countryCodes[0]);
  const [isCountryOpen, setIsCountryOpen] = useState(false);
  const [countrySearch, setCountrySearch] = useState("");

  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [phoneTouched, setPhoneTouched] = useState(false);
  const [emailTouched, setEmailTouched] = useState(false);

  const [hotel, setHotel] = useState("");
  const [hotelArea, setHotelArea] = useState("hurghada");
  const [roomNumber, setRoomNumber] = useState("");
  const [date, setDate] = useState("");

  const [isDatePickerOpen, setIsDatePickerOpen] = useState(false);

  const [calendarMonth, setCalendarMonth] = useState(() => {
    const d = new Date();
    d.setDate(d.getDate() + 1);

    return new Date(
      d.getFullYear(),
      d.getMonth(),
      1
    );
  });

  const [adults, setAdults] = useState("1");
  const [children, setChildren] = useState("0");
  const [infants, setInfants] = useState("0");
  const [lionPhotoSelected, setLionPhotoSelected] = useState(false);
  const [lionPhotoCount, setLionPhotoCount] = useState(1);

  const [selectedVehicle, setSelectedVehicle] =
  useState<"bus" | "van">("bus");

const [selectedMuseum, setSelectedMuseum] =
  useState<"oldMuseum" | "newMuseum">("oldMuseum");

  const [notes, setNotes] = useState("");
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [passportFiles, setPassportFiles] = useState<Array<File | null>>([]);
  const [guideLanguage, setGuideLanguage] = useState("");
  const [promoCode, setPromoCode] = useState("");
  const [promoDiscountPercent, setPromoDiscountPercent] = useState<number | null>(null);
  const [promoFixedAmount, setPromoFixedAmount] = useState<number | null>(null);
  const [promoMessage, setPromoMessage] = useState("");
  const [promoMessageType, setPromoMessageType] = useState<"success" | "error" | "">("");
  const [promoLoading, setPromoLoading] = useState(false);

  const [childrenAgeValues, setChildrenAgeValues] =
    useState<string[]>([]);

  const [infantAgeValues, setInfantAgeValues] =
    useState<string[]>([]);

  const [submitAttempted, setSubmitAttempted] =
    useState(false);

  const [showSuccess, setShowSuccess] = useState(false);
  const [confirmationEmailSent, setConfirmationEmailSent] =
    useState(false);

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

  const passportRequired = [
    "cairo-over-day",
    "luxor-over-day",
    "aswan-over-day",
    "alexandria-over-day",
  ].includes(String(slug));

  useEffect(() => {
    setPassportFiles((previous) =>
      Array.from({ length: totalGuests }, (_, index) => previous[index] ?? null)
    );
  }, [totalGuests]);

  const isPassportsValid =
    passportFiles.length === totalGuests &&
    passportFiles.every((file) => file instanceof File);

  const chargeableGuests =
    Number(adults || 0) +
    Number(children || 0);

  const selectedVehicleOption =
    (slug === "luxor-over-day" || slug === "luxor-over-night") && tour.vehicleOptions
      ? (tour.vehicleOptions as Record<"bus" | "van", { name: string; adultPrice: number; childPrice: number; infantPrice: number }>)[selectedVehicle]
      : null;

  const selectedCairoOption =
    (slug === "cairo-over-day" || slug === "cairo-over-night") && tour.cairoOptions
      ? (tour.cairoOptions as Record<"oldMuseum" | "newMuseum", { name: string; bus: { adultPrice: number; childPrice: number; infantPrice: number }; van: { adultPrice: number; childPrice: number; infantPrice: number } }>)[selectedMuseum]
      : null;

const selectedCairoVehicleOption =
  selectedCairoOption
    ? selectedCairoOption[selectedVehicle]
    : null;

  const baseTotalPrice =
  slug === "speed-boat"
    ? tour.price +
      Math.max(chargeableGuests - 4, 0) * 15
    : (slug === "luxor-over-day" ||
   slug === "luxor-over-night") &&
  selectedVehicleOption
    ? Number(adults || 0) *
        selectedVehicleOption.adultPrice +
      Number(children || 0) *
        selectedVehicleOption.childPrice +
      Number(infants || 0) *
        selectedVehicleOption.infantPrice
    : (slug === "cairo-over-day" ||
   slug === "cairo-over-night") &&
  selectedCairoVehicleOption
    ? Number(adults || 0) *
        selectedCairoVehicleOption.adultPrice +
      Number(children || 0) *
        selectedCairoVehicleOption.childPrice +
      Number(infants || 0) *
        selectedCairoVehicleOption.infantPrice
    : Number(adults || 0) * tour.price +
      Number(children || 0) * tour.childPrice +
      Number(infants || 0) * tour.infantPrice;

  const hotelAreaSurchargePerPerson =
    hotelArea === "makadi-bay" || hotelArea === "sahl-hasheesh"
      ? 5
      : hotelArea === "el-gouna" || hotelArea === "safaga" || hotelArea === "soma-bay"
        ? 10
        : 0;

  const hotelAreaSurcharge =
    (Number(adults || 0) + Number(children || 0)) * hotelAreaSurchargePerPerson;

  const hasLionPhotoOption = tour.category === "desert-adventures" && /safari/i.test(`${String(tour.name || "")} ${String(tour.type || "")}`);
  const effectiveLionPhotoCount = hasLionPhotoOption && lionPhotoSelected ? Math.min(lionPhotoCount, totalGuests) : 0;
  const lionPhotoTotal = effectiveLionPhotoCount * 10;
  const totalPrice = baseTotalPrice + hotelAreaSurcharge + lionPhotoTotal;
  const promoDiscountAmount = promoFixedAmount !== null ? Math.min(totalPrice, promoFixedAmount) : promoDiscountPercent === null ? 0 : Math.round(totalPrice * promoDiscountPercent) / 100;
  const finalTotalPrice = Math.max(0, Math.round((totalPrice - promoDiscountAmount) * 100) / 100);

  const applyPromoCode = async () => {
    const code = promoCode.trim().toUpperCase();
    if (!code) {
      setPromoMessage(isGerman ? "Bitte geben Sie einen Gutscheincode ein." : isFrench ? "Veuillez saisir un code promo." : isRomanian ? "Introdu codul promoțional." : isPolish ? polishHomeText("Please enter a promo code.") : "Please enter a promo code.");
      setPromoMessageType("error");
      return;
    }
    setPromoLoading(true);
    setPromoMessage("");
    setPromoMessageType("");
    try {
      const response = await fetch("/api/promo-codes/validate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code }),
      });
      const result = await response.json();
      const hasPercentDiscount = typeof result.discountPercent === "number";
      const hasFixedDiscount = typeof result.discountAmount === "number";
      if (!response.ok || !result.valid || (!hasPercentDiscount && !hasFixedDiscount)) {
        setPromoDiscountPercent(null);
        setPromoFixedAmount(null);
        setPromoMessage(result.error ? (isFrench ? frenchHomeText(result.error) : isRomanian ? romanianHomeText(result.error) : result.error) : (isGerman ? "Dieser Gutscheincode ist ungültig." : isFrench ? "Ce code promo n’est pas valide." : isRomanian ? "Acest cod promoțional nu este valid." : isPolish ? polishHomeText("This promo code is not valid.") : "This promo code is not valid."));
        setPromoMessageType("error");
        return;
      }
      setPromoCode(result.code || code);
      setPromoDiscountPercent(hasPercentDiscount ? result.discountPercent : null);
      setPromoFixedAmount(hasFixedDiscount ? result.discountAmount : null);
      setPromoMessage(
        isGerman
          ? (hasPercentDiscount ? `Gutscheincode angewendet: ${result.discountPercent}% Rabatt.` : `Gutscheincode angewendet: ${formatCurrency(Number(result.discountAmount))} Rabatt.`)
          : isFrench
            ? (hasPercentDiscount ? `Code promo appliqué : ${result.discountPercent}% de réduction.` : `Code promo appliqué : ${formatCurrency(Number(result.discountAmount))} de réduction.`)
            : isRomanian
              ? (hasPercentDiscount ? `Cod promoțional aplicat: reducere de ${result.discountPercent}%.` : `Cod promoțional aplicat: reducere de ${formatCurrency(Number(result.discountAmount))}.`)
              : (hasPercentDiscount ? `Code applied — ${result.discountPercent}% discount added.` : `Code applied — ${formatCurrency(Number(result.discountAmount))} off.`)
      );
      setPromoMessageType("success");
    } catch {
      setPromoDiscountPercent(null);
      setPromoFixedAmount(null);
      setPromoMessage(isGerman ? "Code konnte nicht geprüft werden. Bitte erneut versuchen." : isFrench ? "Impossible de vérifier le code. Veuillez réessayer." : isRomanian ? "Codul nu a putut fi verificat. Încearcă din nou." : isPolish ? polishHomeText("Could not check the code. Please try again.") : "Could not check the code. Please try again.");
      setPromoMessageType("error");
    } finally {
      setPromoLoading(false);
    }
  };

  const filteredNationalities = useMemo(() => {
    if (!nationality) return [];

    return nationalities
      .filter((n) =>
        n
          .toLowerCase()
          .includes(nationality.toLowerCase())
      )
      .slice(0, 6);
  }, [nationality]);

  const filteredCountryCodes = useMemo(() => {
    if (!countrySearch) return countryCodes;

    return countryCodes.filter(
      (c) =>
        c.name
          .toLowerCase()
          .includes(countrySearch.toLowerCase()) ||
        c.dialCode.includes(countrySearch)
    );
  }, [countrySearch]);

  const tomorrowIso = useMemo(() => {
    const d = new Date();

    d.setDate(d.getDate() + 1);

    const yyyy = d.getFullYear();
    const mm = String(d.getMonth() + 1).padStart(
      2,
      "0"
    );
    const dd = String(d.getDate()).padStart(2, "0");

    return `${yyyy}-${mm}-${dd}`;
  }, []);

  const tomorrowDate = useMemo(() => {
    const d = new Date();

    d.setHours(0, 0, 0, 0);
    d.setDate(d.getDate() + 1);

    return d;
  }, []);

  const calendarDays = useMemo(() => {
    const year = calendarMonth.getFullYear();
    const month = calendarMonth.getMonth();

    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(
      year,
      month + 1,
      0
    );

    const startDay = firstDay.getDay();

    const days: (Date | null)[] = [];

    for (let i = 0; i < startDay; i++) {
      days.push(null);
    }

    for (
      let day = 1;
      day <= lastDay.getDate();
      day++
    ) {
      days.push(
        new Date(year, month, day)
      );
    }

    return days;
  }, [calendarMonth]);

  const monthTitle =
    calendarMonth.toLocaleDateString(
      isGerman ? "de-DE" : isFrench ? "fr-FR" : isRomanian ? "ro-RO" : isRussian ? "ru-RU" : isItalian ? "it-IT" : isPolish ? "pl-PL" : "en-US",
      {
        month: "long",
        year: "numeric",
      }
    );

  const isSameDate = (
    a: Date,
    b: Date
  ) =>
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate();

  const formatSelectedDate = (
    value: string
  ) => {
    if (!value) return "";

    const [year, month, day] = value
      .split("-")
      .map(Number);

    const d = new Date(
      year,
      month - 1,
      day
    );

    return d.toLocaleDateString(
      isGerman ? "de-DE" : isFrench ? "fr-FR" : isRomanian ? "ro-RO" : isPolish ? "pl-PL" : "en-US",
      {
        weekday: "short",
        month: "short",
        day: "numeric",
        year: "numeric",
      }
    );
  };

  const handleDateSelect = (
    selectedDate: Date
  ) => {
    if (selectedDate < tomorrowDate) return;

    const yyyy =
      selectedDate.getFullYear();

    const mm = String(
      selectedDate.getMonth() + 1
    ).padStart(2, "0");

    const dd = String(
      selectedDate.getDate()
    ).padStart(2, "0");

    setDate(
      `${yyyy}-${mm}-${dd}`
    );

    setIsDatePickerOpen(false);
  };

  const goToPreviousMonth = () => {
    const previous = new Date(
      calendarMonth.getFullYear(),
      calendarMonth.getMonth() - 1,
      1
    );

    const currentMonthStart = new Date(
      tomorrowDate.getFullYear(),
      tomorrowDate.getMonth(),
      1
    );

    if (previous < currentMonthStart)
      return;

    setCalendarMonth(previous);
  };

  const goToNextMonth = () => {
    setCalendarMonth(
      new Date(
        calendarMonth.getFullYear(),
        calendarMonth.getMonth() + 1,
        1
      )
    );
  };

  const phoneDigits = phone.replace(/\D/g, "");
  const fullPhoneDigits = `${selectedCountry.dialCode}${phone}`.replace(/\D/g, "");
  const isPhoneValid =
    phoneDigits.length >= 6 &&
    fullPhoneDigits.length >= 8 &&
    fullPhoneDigits.length <= 15 &&
    !/^([0-9])\1+$/.test(fullPhoneDigits);

  const isEmailValid =
    EMAIL_REGEX.test(email.trim());

  const isNameValid =
    name.trim().length >= 2;

  const isDateValid =
    date.length > 0 &&
    date >= tomorrowIso;

  const allChildAgesSet =
    childAges.every(
      (_, i) =>
        Boolean(childrenAgeValues[i])
    );

  const allInfantAgesSet =
    infantAges.every(
      (_, i) =>
        Boolean(infantAgeValues[i])
    );

  const isFormValid =
    isNameValid &&
    isPhoneValid &&
    isEmailValid &&
    isDateValid &&
    allChildAgesSet &&
    allInfantAgesSet &&
    termsAccepted &&
    (!passportRequired || (isPassportsValid && Boolean(guideLanguage)));

  const inputClass = (
    invalid: boolean
  ) =>
    `w-full rounded-2xl border bg-white px-4 py-3.5 text-gray-900 shadow-sm transition-all duration-200 placeholder:text-gray-400 hover:border-slate-300 focus:outline-none focus:ring-4 ${
      invalid
        ? "border-red-400 focus:border-red-500 focus:ring-red-100"
        : "border-gray-200 focus:border-blue-600 focus:ring-blue-100"
    }`;

  const labelClass =
    "mb-2 block text-sm font-semibold text-slate-800";

  const errorText = (msg: string) => (
    <p className="mt-1.5 text-xs font-semibold text-red-600">
      {isFrench ? frenchHomeText(msg) : isRomanian ? romanianHomeText(msg) : isRussian ? russianHomeText(msg) : isItalian ? italianHomeText(msg) : msg}
    </p>
  );

  const handleSubmit = async () => {
  setSubmitAttempted(true);

  if (!isFormValid) return;

  const fullPhone =
    `${selectedCountry.dialCode} ${phone.trim()}`;

  const message = `
NEW BOOKING REQUEST

Tour: ${isFrench ? frenchTourCopy(tour.slug, "name", tour.name) : isRomanian ? romanianTourCopy(tour.slug, "name", tour.name) : isRussian ? russianTourCopy(tour.slug, "name", tour.name) : isItalian ? italianTourCopy(tour.slug, "name", tour.name) : tour.name}

${passportRequired ? `Preferred Guide Language: ${guideLanguage}\n\n` : ""}

Museum: ${
    (slug === "cairo-over-day" ||
  slug === "cairo-over-night") &&
selectedCairoOption
      ? selectedCairoOption.name
      : "Not specified"
  }

Vehicle: ${
    (slug === "luxor-over-day" ||
  slug === "luxor-over-night") &&
selectedVehicleOption
      ? selectedVehicleOption.name
      : (slug === "cairo-over-day" ||
   slug === "cairo-over-night") &&
  selectedCairoVehicleOption
      ? selectedVehicle === "bus"
        ? "Bus"
        : "Van"
      : "Not specified"
  }

Full Name: ${name.trim()}

Nationality: ${nationality || "Not specified"}

Email: ${email.trim()}

Hotel: ${hotel || "Not specified"}

Hotel Area: ${hotelArea}

Hotel Area Surcharge: ${formatCurrency(hotelAreaSurcharge)}

Lion Photo with the Lion: ${effectiveLionPhotoCount > 0 ? `${effectiveLionPhotoCount} people × €10 = ${formatCurrency(lionPhotoTotal)}` : "Not selected"}

Promo Code: ${promoDiscountPercent !== null ? promoCode.trim().toUpperCase() : "Not used"}

Total Before Discount: €${totalPrice}

Discount: ${formatCurrency(promoDiscountAmount)}

Room Number: ${roomNumber || "Not specified"}

Tour Date: ${date}

Adults: ${adults}

Children: ${children}

Infants: ${infants}

Total Guests: ${totalGuests}

Booking Terms Accepted: ${termsAccepted ? "Yes" : "No"}

Lion Photo with the Lion: ${effectiveLionPhotoCount > 0 ? `${effectiveLionPhotoCount} people × €10 = ${formatCurrency(lionPhotoTotal)}` : "Not selected"}

Children Ages: ${
    childrenAgeValues
      .filter(Boolean)
      .join(", ") || "-"
  }

Infant Ages: ${
    infantAgeValues
      .filter(Boolean)
      .join(", ") || "-"
  }

Total Price: ${formatCurrency(finalTotalPrice)}\n\nOriginal EUR Total: €${finalTotalPrice.toFixed(2)}\n\nCurrency: ${currency}\n\nExchange Rate: ${rate || "unavailable"}

WhatsApp: ${fullPhone}

Notes:

${notes.trim() || "-"}
`;

  const html = message
    .trim()
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/\n/g, "<br />");

  const { data: { session } } = await supabase.auth.getSession();

  try {
    const bookingFormData = new FormData();
    bookingFormData.append("subject", `New Tour Booking - ${isPolish ? polishTourCopy(tour.slug, "name", tour.name) : tour.name}`);
    bookingFormData.append("tourSlug", String(slug));
    if (promoDiscountPercent !== null) {
      bookingFormData.append("couponCode", promoCode.trim().toUpperCase());
    }
    bookingFormData.append(
      "html",
      `
        <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #1e293b;">
          <h2 style="color: #0f172a;">New Tour Booking Request</h2>
          <div>${html}</div>
        </div>
      `
    );
    bookingFormData.append("replyTo", email.trim());
    bookingFormData.append("locale", isPolish ? "pl" : "en");
    bookingFormData.append("accessToken", session?.access_token || "");
    passportFiles.slice(0, totalGuests).forEach((file) => {
      if (file) bookingFormData.append("passports", file, file.name);
    });

    const response = await fetch("/api/send-booking", {
      method: "POST",
      body: bookingFormData,
    });

    const result = await response.json();

    if (!response.ok || !result.success) {
      throw new Error(
        result.error || "Failed to send booking"
      );
    }

    setConfirmationEmailSent(result.customerEmailSent !== false);
    setShowSuccess(true);
  } catch (error) {
  console.error(
    "Booking submission error:",
    error
  );

  alert(
    error instanceof Error
      ? error.message
      : isGerman
        ? "Beim Absenden Ihrer Buchung ist ein Fehler aufgetreten."
        : isFrench
          ? "Une erreur s’est produite lors de l’envoi de votre réservation."
          : isRomanian
            ? "A apărut o eroare la trimiterea rezervării."
            : isPolish
              ? "Wystąpił błąd podczas wysyłania rezerwacji."
              : "Something went wrong while submitting your booking"
  );
}
};

  if (!baseTour && !tourOverride.category && catalogLoaded) notFound();
  if (!baseTour && !tourOverride.category) return <main className="min-h-screen p-8 text-center text-blue-950">{isItalian ? "Caricamento dei dettagli dell’escursione…" : isGerman ? "Ausflugsdetails werden geladen…" : isFrench ? "Chargement des détails de l’excursion…" : isRomanian ? "Se încarcă detaliile excursiei…" : isRussian ? "Загрузка информации об экскурсии…" : isPolish ? polishHomeText("Loading tour details…") : "Loading tour details…"}</main>;
  if (tour.available === false) notFound();

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-8 md:py-12">
      <BookingSuccessModal
        open={showSuccess}
        guestName={name.trim()}
        bookingName={isPolish ? polishTourCopy(tour.slug, "name", tour.name) : isGerman ? germanTourCopy(tour.slug, "name", tour.name) : isFrench ? frenchTourCopy(tour.slug, "name", tour.name) : isRomanian ? romanianTourCopy(tour.slug, "name", tour.name) : isRussian ? russianTourCopy(tour.slug, "name", tour.name) : isItalian ? italianTourCopy(tour.slug, "name", tour.name) : tour.name}
        email={email.trim()}
        emailSent={confirmationEmailSent}
        backHref="/tours"
        backLabel={isPolish ? "Wróć do wycieczek" : isItalian ? "Torna alle escursioni" : isGerman ? "Zurück zu den Ausflügen" : isFrench ? "Retour aux excursions" : isRomanian ? "Înapoi la excursii" : isRussian ? "Назад к экскурсиям"  : "Back to Tours"}
        onClose={() => setShowSuccess(false)}
      />
      <div className="mx-auto max-w-7xl">

        {/* Header */}

        <div className="relative mb-8 overflow-hidden rounded-[28px] bg-gradient-to-br from-blue-950 via-blue-900 to-blue-800 text-white shadow-[0_25px_70px_-30px_rgba(15,23,42,0.65)]">

          <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-orange-500/10 blur-2xl" />

          <div className="absolute -bottom-28 left-16 h-64 w-64 rounded-full bg-blue-400/10 blur-2xl" />

          <div className="absolute right-1/3 top-1/2 h-32 w-32 -translate-y-1/2 rounded-full bg-white/5 blur-xl" />

          <div className="relative p-7 md:p-10 lg:p-12">

            <div className="relative">

              <div className="mb-5 inline-flex items-center rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-blue-100 backdrop-blur-md">
                <HomeText en="Secure Booking" de="Sichere Buchung" />
              </div>

              <p className="text-sm font-bold uppercase tracking-[0.14em] text-orange-400">
                {isPolish ? polishTourCopy(tour.slug, "name", tour.name) : tour.name}
              </p>

              <h1 className="mt-2 text-3xl font-bold tracking-tight md:text-5xl">
                <HomeText en="Book Your Tour" de="Buchen Sie Ihre Tour" />
              </h1>

              <p className="mt-4 max-w-2xl text-sm leading-6 text-blue-100 md:text-base">
                <HomeText en="Complete your booking details below and our team will confirm your reservation shortly" de="Vervollständigen Sie Ihre Buchungsdaten. Unser Team bestätigt Ihre Reservierung in Kürze." />
              </p>

              <div className="mt-7 flex flex-wrap gap-3 text-xs font-semibold text-blue-100">

                <span className="rounded-full border border-white/10 bg-white/10 px-4 py-2 backdrop-blur-md">
                  <HomeText en="Secure Booking" de="Sichere Buchung" />
                </span>

                <span className="rounded-full border border-white/10 bg-white/10 px-4 py-2 backdrop-blur-md">
                  <HomeText en="Quick Confirmation" de="Schnelle Bestätigung" />
                </span>

                <span className="rounded-full border border-orange-400/20 bg-orange-500/10 px-4 py-2 text-orange-100 backdrop-blur-md">
                  <HomeText en="Professional Service" de="Professioneller Service" />
                </span>

              </div>

            </div>

          </div>

        </div>

        <div className="grid gap-8 lg:grid-cols-3">

          {/* Form */}

          <div className="rounded-[28px] border border-slate-200/80 bg-white p-6 shadow-[0_25px_70px_-35px_rgba(15,23,42,0.35)] md:p-8 lg:col-span-2">

            {/* Guest Information */}

            <div className="mb-8">

              <div className="mb-6 flex items-center gap-3 border-b border-slate-100 pb-5">

                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-950 to-blue-800 text-white shadow-md shadow-blue-900/15">
                  <span className="text-sm font-bold">
                    01
                  </span>
                </div>

                <div>

                  <h2 className="text-xl font-bold text-slate-900">
                    <HomeText en="Guest Information" de="Gästeinformationen" />
                  </h2>

                  <p className="text-sm text-slate-500">
                    <HomeText en="Tell us who will be joining the tour" de="Teilen Sie uns mit, wer an der Tour teilnimmt" />
                  </p>

                </div>

              </div>

              <div className="grid gap-5 md:grid-cols-2">

                {/* Name */}

                <div>

                  <label className={labelClass}>
                    {isItalian ? "Nome completo" : isPolish ? polishHomeText("Full Name") : "Full Name"}{" "}
                    <span className="text-red-500">
                      *
                    </span>
                  </label>

                  <input
                    type="text"
                    placeholder={isItalian ? "Inserisci il tuo nome completo" : isGerman ? "Vollständiger Name" : isFrench ? "Saisissez votre nom complet" : isRomanian ? "Introdu numele complet" : isRussian ? "Введите полное имя" : isPolish ? polishHomeText("Enter your full name") : "Enter your full name"}
                    value={name}
                    onChange={(e) =>
                      setName(e.target.value)
                    }
                    className={inputClass(
                      submitAttempted &&
                        !isNameValid
                    )}
                  />

                  {submitAttempted &&
                    !isNameValid &&
                    errorText(
                      "Please enter the guest's full name"
                    )}

                </div>

                {/* Nationality */}

                <div className="relative">

                  <label className={labelClass}>
                    <HomeText en="Nationality" de="Nationalität" />
                  </label>

                  <input
                    type="text"
                    placeholder={isItalian ? "Seleziona la nazionalità" : isGerman ? "Nationalität auswählen" : isFrench ? "Choisissez votre nationalité" : isRomanian ? "Selectează naționalitatea" : isRussian ? "Выберите гражданство" : isPolish ? polishHomeText("Select your nationality") : "Select your nationality"}
                    value={nationality}
                    onChange={(e) => {
                      setNationality(
                        e.target.value
                      );
                      setIsNationalityOpen(
                        true
                      );
                    }}
                    onFocus={() =>
                      setIsNationalityOpen(
                        true
                      )
                    }
                    onBlur={() =>
                      setTimeout(
                        () =>
                          setIsNationalityOpen(
                            false
                          ),
                        150
                      )
                    }
                    className={inputClass(false)}
                  />

                  {isNationalityOpen &&
                    filteredNationalities.length >
                      0 && (
                      <div className="absolute z-30 mt-2 w-full overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl">

                        {filteredNationalities.map(
                          (item) => (
                            <button
                              key={item}
                              type="button"
                              onMouseDown={(e) =>
                                e.preventDefault()
                              }
                              onClick={() => {
                                setNationality(
                                  item
                                );
                                setIsNationalityOpen(
                                  false
                                );
                              }}
                              className="block w-full border-b border-slate-100 px-4 py-3 text-left text-sm text-slate-700 transition hover:bg-blue-50 hover:text-blue-800 last:border-b-0"
                            >
                              {item}
                            </button>
                          )
                        )}

                      </div>
                    )}

                </div>

              </div>

              {/* Contact */}

              <div className="mt-5 grid gap-5 md:grid-cols-2">

                {/* Email */}

                <div>

                  <label className={labelClass}>
                    {isItalian ? "Indirizzo email (solo Gmail)" : isGerman ? "E-Mail-Adresse (nur Gmail)" : isFrench ? "Adresse e-mail (Gmail uniquement)" : isRomanian ? "Adresă de e-mail (doar Gmail)" : isPolish ? polishHomeText("Email Address (Gmail only)") : "Email Address (Gmail only)"}{" "}
                    <span className="text-red-500">
                      *
                    </span>
                  </label>

                  <input
                    type="email"
                    placeholder="yourname@gmail.com"
                    value={email}
                    onChange={(e) =>
                      setEmail(e.target.value)
                    }
                    onBlur={() => setEmailTouched(true)}
                    aria-invalid={(emailTouched || submitAttempted) && !isEmailValid}
                    className={inputClass(
                      (emailTouched || submitAttempted) &&
                        !isEmailValid
                    )}
                  />

                  <p className="mt-1.5 text-xs text-slate-500">{isItalian ? "Usa un indirizzo Gmail che termina con @gmail.com" : isGerman ? "Verwenden Sie eine Gmail-Adresse mit der Endung @gmail.com" : isFrench ? "Utilisez une adresse Gmail se terminant par @gmail.com" : isRomanian ? "Folosește o adresă Gmail care se termină în @gmail.com" : isRussian ? "Используйте адрес Gmail, оканчивающийся на @gmail.com" : isPolish ? polishHomeText("Use a Gmail address ending in @gmail.com") : "Use a Gmail address ending in @gmail.com"}</p>

                  {(emailTouched || submitAttempted) &&
                    !isEmailValid &&
                    errorText(
                      "Enter a valid Gmail address (example@gmail.com)"
                    )}

                </div>

                {/* Phone */}

                <div>

                  <label className={labelClass}>
                    {isItalian ? "Numero WhatsApp" : isPolish ? polishHomeText("WhatsApp Number") : "WhatsApp Number"}{" "}
                    <span className="text-red-500">
                      *
                    </span>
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
                        className="flex h-full min-w-[105px] items-center justify-center gap-2 rounded-2xl border border-gray-200 bg-white px-3 text-gray-900 shadow-sm transition hover:border-blue-400 focus:border-blue-600 focus:outline-none focus:ring-4 focus:ring-blue-100"
                      >

                        <FlagIcon
                          iso={
                            selectedCountry.iso
                          }
                          name={
                            selectedCountry.name
                          }
                        />

                        <span className="text-sm font-semibold">
                          {
                            selectedCountry.dialCode
                          }
                        </span>

                        <span className="text-xs text-gray-400">
                          ▼
                        </span>

                      </button>

                      {isCountryOpen && (
                        <div className="absolute left-0 top-full z-40 mt-2 w-80 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl">

                          <div className="border-b border-slate-100 bg-slate-50/80 p-3">

                            <input
                              type="text"
                              placeholder={isItalian ? "Cerca un paese..." : isGerman ? "Land suchen..." : isFrench ? "Rechercher un pays..." : isRomanian ? "Caută țara..." : isRussian ? "Поиск страны..." : isPolish ? polishHomeText("Search country...") : "Search country..."}
                              value={countrySearch}
                              onChange={(e) =>
                                setCountrySearch(
                                  e.target.value
                                )
                              }
                              className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-gray-900 outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                              autoFocus
                            />

                          </div>

                          <div className="max-h-64 overflow-y-auto">

                            {filteredCountryCodes.map(
                              (c) => (
                                <button
                                  key={isFrench ? frenchHomeText(c.name) : isRomanian ? romanianHomeText(c.name) : isRussian ? russianHomeText(c.name) : isItalian ? italianHomeText(c.name) : c.name}
                                  type="button"
                                  onMouseDown={(e) =>
                                    e.preventDefault()
                                  }
                                  onClick={() => {
                                    setSelectedCountry(
                                      c
                                    );
                                    setIsCountryOpen(
                                      false
                                    );
                                    setCountrySearch(
                                      ""
                                    );
                                  }}
                                  className="flex w-full items-center gap-3 border-b border-slate-50 px-4 py-3 text-left text-sm text-slate-700 transition hover:bg-blue-50"
                                >

                                  <FlagIcon
                                    iso={c.iso}
                                    name={isFrench ? frenchHomeText(c.name) : isRomanian ? romanianHomeText(c.name) : isItalian ? italianHomeText(c.name) : c.name}
                                  />

                                  <span className="flex-1">
                                    {c.name}
                                  </span>

                                  <span className="font-semibold text-slate-400">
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
                      placeholder={isItalian ? "Numero di telefono" : isGerman ? "Telefonnummer" : isFrench ? "Numéro de téléphone" : isRomanian ? "Număr de telefon" : isRussian ? "Номер телефона" : isPolish ? polishHomeText("Phone number") : "Phone number"}
                      value={phone}
                      onChange={(e) =>
                        setPhone(
                          e.target.value
                        )
                      }
                      onBlur={() => setPhoneTouched(true)}
                      aria-invalid={(phoneTouched || submitAttempted) && !isPhoneValid}
                      className={
                        inputClass(
                          (phoneTouched || submitAttempted) &&
                            !isPhoneValid
                        ) +
                        " flex-1"
                      }
                    />

                  </div>

                  {(phoneTouched || submitAttempted) &&
                    !isPhoneValid &&
                    errorText(
                      "Enter a valid WhatsApp number with 6+ local digits (7–15 digits including country code)"
                    )}

                </div>

              </div>

            </div>

            {/* Hotel Information */}

            <div className="mb-8">

              <div className="mb-6 flex items-center gap-3 border-b border-slate-100 pb-5">

                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-950 to-blue-800 text-white shadow-md shadow-blue-900/15">
                  <span className="text-sm font-bold">
                    02
                  </span>
                </div>

                <div>

                  <h2 className="text-xl font-bold text-slate-900">
                    <HomeText en="Hotel Information" de="Hotelinformationen" />
                  </h2>

                  <p className="text-sm text-slate-500">
                    <HomeText en="Where should we pick you up" de="Wo sollen wir Sie abholen?" />
                  </p>

                </div>

              </div>

              <div className="grid gap-4 md:grid-cols-3">
                <div className="min-w-0">
                  <label className={labelClass}>
                    <HomeText en="Hotel Name" de="Hotelname" />
                  </label>
                  <input
                    type="text"
                    placeholder={isItalian ? "Nome del tuo hotel" : isGerman ? "Name Ihres Hotels" : isFrench ? "Nom de votre hôtel" : isRomanian ? "Numele hotelului tău" : isRussian ? "Название вашего отеля" : isPolish ? polishHomeText("Your hotel name") : "Your hotel name"}
                    value={hotel}
                    onChange={(e) => setHotel(e.target.value)}
                    className={inputClass(false)}
                  />
                </div>

                <div className="min-w-0">
                  <label className={labelClass}>
                    <HomeText en="Hotel Area" de="Hotelregion" />
                  </label>
                  <select
                    value={hotelArea}
                    onChange={(e) => setHotelArea(e.target.value)}
                    className={inputClass(false)}
                  >
                    <option value="hurghada">Hurghada</option>
                    <option value="makadi-bay">Makadi Bay</option>
                    <option value="sahl-hasheesh">Sahl Hasheesh</option>
                    <option value="el-gouna">El Gouna</option>
                    <option value="safaga">Safaga</option>
                    <option value="soma-bay">Soma Bay</option>
                  </select>
                  <div className="mt-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs leading-5 text-slate-600">
                    {hotelAreaSurchargePerPerson === 0
                      ? <HomeText en="Hotel pickup in Hurghada is included." de="Hotelabholung in Hurghada ist inklusive." />
                      : <HomeText en={`Additional pickup fee: ${formatCurrency(hotelAreaSurchargePerPerson)} per adult or child.`} de={`Zusätzliche Abholgebühr: ${formatCurrency(hotelAreaSurchargePerPerson)} pro Erwachsenem oder Kind.`} />}
                  </div>
                </div>

                <div className="min-w-0">
                  <label className={labelClass}>
                    <HomeText en="Room Number" de="Zimmernummer" />
                  </label>
                  <input
                    type="text"
                    placeholder={isItalian ? "Numero della camera" : isGerman ? "Zimmernummer" : isFrench ? "Numéro de chambre" : isRomanian ? "Numărul camerei" : isRussian ? "Номер комнаты" : isPolish ? polishHomeText("Room number") : "Room number"}
                    value={roomNumber}
                    onChange={(e) => setRoomNumber(e.target.value)}
                    className={inputClass(false)}
                  />
                </div>
              </div>

            </div>

            {/* Tour Information */}

            <div className="mb-8">

              <div className="mb-6 flex items-center gap-3 border-b border-slate-100 pb-5">

                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-950 to-blue-800 text-white shadow-md shadow-blue-900/15">
                  <span className="text-sm font-bold">
                    03
                  </span>
                </div>

                <div>

                  <h2 className="text-xl font-bold text-slate-900">
                    <HomeText en="Tour Information" de="Tourinformationen" />
                  </h2>

                  <p className="text-sm text-slate-500">
                    <HomeText en="Select your preferred tour date" de="Wählen Sie Ihr gewünschtes Tourdatum" />
                  </p>

                </div>

              </div>

              <label className={labelClass}>
                <HomeText en="Tour Date" de="Tourdatum" />{" "}
                <span className="text-red-500">
                  *
                </span>
              </label>

              {/* Professional Custom Date Picker */}

              <div className="relative">

                <button
                  type="button"
                  onClick={() =>
                    setIsDatePickerOpen(
                      (v) => !v
                    )
                  }
                  className={`flex min-h-[62px] w-full items-center justify-between rounded-2xl border bg-white px-4 text-left shadow-sm transition-all focus:outline-none focus:ring-4 ${
                    submitAttempted &&
                    !isDateValid
                      ? "border-red-400 focus:border-red-500 focus:ring-red-100"
                      : isDatePickerOpen
                      ? "border-blue-600 ring-4 ring-blue-100"
                      : "border-gray-200 hover:border-blue-400"
                  }`}
                >

                  <div className="flex items-center gap-3">

                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-950 text-orange-400">

                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        strokeWidth="1.8"
                        stroke="currentColor"
                        className="h-5 w-5"
                      >

                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M6.75 3v2.25M17.25 3v2.25M3 9.75h18M4.5 5.25h15A1.5 1.5 0 0 1 21 6.75v12A1.5 1.5 0 0 1 19.5 20.25h-15A1.5 1.5 0 0 1 3 18.75v-12A1.5 1.5 0 0 1 4.5 5.25Z"
                        />

                      </svg>

                    </div>

                    <div>

                      <p
                        className={`text-sm font-semibold ${
                          date
                            ? "text-slate-900"
                            : "text-slate-400"
                        }`}
                      >
                        {date
                          ? formatSelectedDate(
                              date
                            )
                          : (isGerman ? "Wählen Sie Ihr Tourdatum" : isFrench ? "Choisissez la date de votre excursion" : isRomanian ? "Selectează data excursiei" : isPolish ? polishHomeText("Select your tour date") : "Select your tour date")}
                      </p>

                      <p className="text-xs text-slate-400">
                        <HomeText en="Available from tomorrow" de="Ab morgen verfügbar" />
                      </p>

                    </div>

                  </div>

                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth="1.8"
                    stroke="currentColor"
                    className={`h-5 w-5 text-slate-400 transition-transform ${
                      isDatePickerOpen
                        ? "rotate-180"
                        : ""
                    }`}
                  >

                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="m19.5 8.25-7.5 7.5-7.5-7.5"
                    />

                  </svg>

                </button>

                {isDatePickerOpen && (

                  <div className="absolute left-0 right-0 top-full z-50 mt-3 overflow-hidden rounded-[24px] border border-slate-200 bg-white shadow-2xl md:w-[390px]">

                    {/* Calendar Header */}

                    <div className="relative overflow-hidden bg-gradient-to-br from-blue-950 via-blue-900 to-blue-800 p-5 text-white">

                      <div className="absolute -right-10 -top-10 h-28 w-28 rounded-full bg-orange-500/10 blur-xl" />

                      <div className="relative">

                        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-blue-200">
                          <HomeText en="Select Tour Date" de="Tourdatum auswählen" />
                        </p>

                        <p className="mt-1 text-xl font-bold">
                          {date
                            ? formatSelectedDate(
                                date
                              )
                            : (isGerman ? "Datum auswählen" : isFrench ? "Choisir une date" : isRomanian ? "Alege o dată" : isPolish ? polishHomeText("Choose a date") : "Choose a date")}
                        </p>

                      </div>

                    </div>

                    {/* Calendar */}

                    <div className="p-5">

                      {/* Month Navigation */}

                      <div className="mb-5 flex items-center justify-between">

                        <button
                          type="button"
                          onClick={
                            goToPreviousMonth
                          }
                          disabled={
                            calendarMonth.getFullYear() ===
                              tomorrowDate.getFullYear() &&
                            calendarMonth.getMonth() ===
                              tomorrowDate.getMonth()
                          }
                          className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 text-slate-600 transition hover:border-blue-200 hover:bg-blue-50 disabled:cursor-not-allowed disabled:opacity-30"
                        >
                          ‹
                        </button>

                        <h3 className="text-base font-bold text-slate-900">
                          {monthTitle}
                        </h3>

                        <button
                          type="button"
                          onClick={
                            goToNextMonth
                          }
                          className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 text-slate-600 transition hover:border-blue-200 hover:bg-blue-50"
                        >
                          ›
                        </button>

                      </div>

                      {/* Week Days */}

                      <div className="mb-2 grid grid-cols-7">

                        {(isRomanian ? ["Du", "Lu", "Ma", "Mi", "Jo", "Vi", "Sâ"] : isFrench ? ["Dim", "Lun", "Mar", "Mer", "Jeu", "Ven", "Sam"] : isGerman ? ["So", "Mo", "Di", "Mi", "Do", "Fr", "Sa"] : ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]).map((day) => (

                          <div
                            key={day}
                            className="py-2 text-center text-xs font-bold text-slate-400"
                          >
                            {day}
                          </div>

                        ))}

                      </div>

                      {/* Days */}

                      <div className="grid grid-cols-7 gap-1">

                        {calendarDays.map(
                          (day, index) => {

                            if (!day) {

                              return (
                                <div
                                  key={`empty-${index}`}
                                  className="h-10"
                                />
                              );

                            }

                            const disabled =
  day < tomorrowDate;

                            const selected =
                              date &&
                              isSameDate(
                                day,
                                new Date(
                                  Number(
                                    date.split(
                                      "-"
                                    )[0]
                                  ),
                                  Number(
                                    date.split(
                                      "-"
                                    )[1]
                                  ) - 1,
                                  Number(
                                    date.split(
                                      "-"
                                    )[2]
                                  )
                                )
                              );

                            const today =
                              isSameDate(
                                day,
                                new Date()
                              );

                            return (

                              <button
                                key={day.toISOString()}
                                type="button"
                                disabled={disabled}
                                onClick={() =>
                                  handleDateSelect(
                                    day
                                  )
                                }
                                className={`relative flex h-10 items-center justify-center rounded-xl text-sm font-semibold transition-all ${
                                  disabled
                                    ? "cursor-not-allowed text-slate-200"
                                    : selected
                                    ? "bg-blue-950 text-white shadow-md shadow-blue-900/20"
                                    : "text-slate-700 hover:bg-blue-50 hover:text-blue-800"
                                }`}
                              >

                                {day.getDate()}

                                {today &&
                                  !selected &&
                                  !disabled && (

                                    <span className="absolute bottom-1 h-1 w-1 rounded-full bg-orange-500" />

                                  )}

                              </button>

                            );

                          }
                        )}

                      </div>

                      {/* Calendar Footer */}

                      <div className="mt-5 border-t border-slate-100 pt-4">

                        <div className="flex items-center gap-2 text-xs text-slate-500">

                          <span className="h-2 w-2 rounded-full bg-orange-500" />

                          <HomeText en="Today" de="Heute" />

                        </div>

                        <p className="mt-2 text-xs text-slate-400">
                          <HomeText en="Dates before tomorrow are unavailable" de="Daten vor morgen sind nicht verfügbar" />
                        </p>

                      </div>

                    </div>

                  </div>

                )}

              </div>

              <p className="mt-2 text-xs text-slate-400">
                <HomeText en="Please select a date from tomorrow onward" de="Bitte wählen Sie ein Datum ab morgen" />
              </p>

              {submitAttempted &&
                !isDateValid &&
                errorText(isGerman ? "Bitte wählen Sie ein gültiges Tourdatum" : isFrench ? "Veuillez choisir une date d’excursion valide" : isRomanian ? "Selectează o dată validă pentru excursie" : isPolish ? polishHomeText("Please select a valid tour date") : "Please select a valid tour date")}

            </div>

            {/* Guests */}

            <div className="mb-8">

              <div className="mb-6 flex items-center gap-3 border-b border-slate-100 pb-5">

                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-950 to-blue-800 text-white shadow-md shadow-blue-900/15">
                  <span className="text-sm font-bold">
                    04
                  </span>
                </div>

                <div>

                  <h2 className="text-xl font-bold text-slate-900">
                    <HomeText en="Guests" de="Gäste" />
                  </h2>

                  <p className="text-sm text-slate-500">
                    <HomeText en="Tell us how many guests are travelling" de="Wie viele Gäste reisen mit?" />
                  </p>

                </div>

              </div>

              <div className="grid gap-5 md:grid-cols-3">

                {(slug === "cairo-over-day" ||
  slug === "cairo-over-night") &&
  tour.cairoOptions && (
  <div className="mb-5 md:col-span-3">
    <label className={labelClass}>
      <HomeText en="Museum Experience" de="Museumserlebnis" />
    </label>
    <p className="mb-3 mt-1 text-sm text-slate-500">
      <HomeText en="Choose which museum you would like to visit" de="Wählen Sie das Museum, das Sie besuchen möchten" />
    </p>
    <div className="grid gap-3 sm:grid-cols-2">
      {([
        { value: "oldMuseum", title: "Old Museum", deTitle: "Altes Museum", detail: "Egyptian Museum in Tahrir", deDetail: "Ägyptisches Museum am Tahrir-Platz" },
        { value: "newMuseum", title: "New Museum", deTitle: "Neues Museum", detail: "Grand Egyptian Museum (GEM)", deDetail: "Grand Egyptian Museum (GEM)" },
      ] as const).map((museum) => {
        const selected = selectedMuseum === museum.value;
        return (
          <button
            key={museum.value}
            type="button"
            onClick={() => setSelectedMuseum(museum.value)}
            aria-pressed={selected}
            className={`flex min-h-[92px] items-center gap-3 rounded-xl border p-4 text-left transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 ${
              selected ? "border-blue-700 bg-blue-50 shadow-sm ring-1 ring-blue-700/10" : "border-slate-200 bg-white hover:border-blue-300 hover:bg-slate-50"
            }`}
          >
            <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${selected ? "bg-blue-800 text-white" : "bg-slate-100 text-slate-600"}`} aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" stroke="currentColor" strokeWidth="1.7">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 9l9-5 9 5M5 10v8m4-8v8m6-8v8m4-8v8M3 20h18M2 22h20" />
              </svg>
            </span>
            <span className="min-w-0 flex-1">
              <span className={`block text-sm font-bold ${selected ? "text-blue-950" : "text-slate-800"}`}>
                <HomeText en={museum.title} de={museum.deTitle} />
              </span>
              <span className="mt-1 block text-xs leading-5 text-slate-500">
                <HomeText en={museum.detail} de={museum.deDetail} />
              </span>
            </span>
            <span className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${selected ? "border-blue-700 bg-blue-700 text-white" : "border-slate-300 bg-white text-transparent"}`} aria-hidden="true">
              <svg viewBox="0 0 20 20" fill="none" className="h-3 w-3" stroke="currentColor" strokeWidth="2.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="m4 10 4 4 8-8" />
              </svg>
            </span>
          </button>
        );
      })}
    </div>
  </div>
)}

{(((slug === "luxor-over-day" ||
   slug === "luxor-over-night") &&
  tour.vehicleOptions) ||
  ((slug === "cairo-over-day" ||
  slug === "cairo-over-night") &&
  tour.cairoOptions)) && (
  <div className="mb-5 md:col-span-3">
    <label className={labelClass}>
      <HomeText en="Choose Your Vehicle" de="Wählen Sie Ihr Fahrzeug" />
    </label>
    <p className="mb-3 mt-1 text-sm text-slate-500">
      <HomeText en="Select your preferred transport option" de="Wählen Sie Ihre bevorzugte Transportoption" />
    </p>
    <div className="grid gap-3 sm:grid-cols-2">
      {([
        { value: "bus", title: "Bus", deTitle: "Bus", detail: "Comfortable group transport", deDetail: "Komfortabler Gruppentransport" },
        { value: "van", title: "Van", deTitle: "Van", detail: "Smaller group, more flexible", deDetail: "Kleinere Gruppe, flexibler unterwegs" },
      ] as const).map((vehicle) => {
        const selected = selectedVehicle === vehicle.value;
        return (
          <button
            key={vehicle.value}
            type="button"
            onClick={() => setSelectedVehicle(vehicle.value)}
            aria-pressed={selected}
            className={`flex min-h-[86px] items-center gap-3 rounded-xl border p-4 text-left transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 ${
              selected ? "border-blue-700 bg-blue-50 shadow-sm ring-1 ring-blue-700/10" : "border-slate-200 bg-white hover:border-blue-300 hover:bg-slate-50"
            }`}
          >
            <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${selected ? "bg-blue-800 text-white" : "bg-slate-100 text-slate-600"}`} aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" stroke="currentColor" strokeWidth="1.7">
                {vehicle.value === "bus" ? (
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 16V6a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v10M5 11h14M7 16v2m10-2v2M4 18h16M7 20h.01M17 20h.01" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 15V9a2 2 0 0 1 2-2h9l4 4v4M3 15h18M7 18h.01M17 18h.01M6 18a2 2 0 1 0 0 .01M18 18a2 2 0 1 0 0 .01" />
                )}
              </svg>
            </span>
            <span className="min-w-0 flex-1">
              <span className={`block text-sm font-bold ${selected ? "text-blue-950" : "text-slate-800"}`}>
                <HomeText en={vehicle.title} de={vehicle.deTitle} />
              </span>
              <span className="mt-1 block text-xs leading-5 text-slate-500">
                <HomeText en={vehicle.detail} de={vehicle.deDetail} />
              </span>
            </span>
            <span className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${selected ? "border-blue-700 bg-blue-700 text-white" : "border-slate-300 bg-white text-transparent"}`} aria-hidden="true">
              <svg viewBox="0 0 20 20" fill="none" className="h-3 w-3" stroke="currentColor" strokeWidth="2.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="m4 10 4 4 8-8" />
              </svg>
            </span>
          </button>
        );
      })}
    </div>
  </div>
                )}

                <div>

                  <label className={labelClass}>
                    <HomeText en="Adults" de="Erwachsene" />
                  </label>

                  <select
                    value={adults}
                    onChange={(e) =>
                      setAdults(
                        e.target.value
                      )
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

                <div>

                  <label className={labelClass}>
                    Children{" "}
                    <span className="font-normal text-slate-400">
                      (5–10)
                    </span>
                  </label>

                  <select
                    value={children}
                    onChange={(e) => {

                      const value =
                        e.target.value;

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

                <div>

                  <label className={labelClass}>
                    Infants{" "}
                    <span className="font-normal text-slate-400">
                      (1–4)
                    </span>
                  </label>

                  <select
                    value={infants}
                    onChange={(e) => {

                      const value =
                        e.target.value;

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

            </div>

            {/* Children Ages */}

            {childAges.length > 0 && (

              <div className="mb-8 rounded-[22px] border border-blue-100 bg-gradient-to-br from-slate-50 to-blue-50/40 p-5 shadow-sm">

                <h3 className="mb-4 text-base font-bold text-slate-900">
                  <HomeText en="Children Ages" de="Alter der Kinder" />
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
                              ]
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
                            {isGerman ? `Alter von Kind ${index + 1} auswählen` : isFrench ? `Choisir l’âge de l’enfant ${index + 1}` : isRomanian ? `Alege vârsta copilului ${index + 1}` : `Select Child ${index + 1} Age`}
                          </option>

                          <option value="5">{isGerman ? "5 Jahre" : isFrench ? "5 ans" : isRomanian ? "5 ani" : isPolish ? polishHomeText("5 years") : "5 years"}</option>

                          <option value="6">{isGerman ? "6 Jahre" : isFrench ? "6 ans" : isRomanian ? "6 ani" : isPolish ? polishHomeText("6 years") : "6 years"}</option>

                          <option value="7">{isGerman ? "7 Jahre" : isFrench ? "7 ans" : isRomanian ? "7 ani" : isPolish ? polishHomeText("7 years") : "7 years"}</option>

                          <option value="8">{isGerman ? "8 Jahre" : isFrench ? "8 ans" : isRomanian ? "8 ani" : isPolish ? polishHomeText("8 years") : "8 years"}</option>

                          <option value="9">{isGerman ? "9 Jahre" : isFrench ? "9 ans" : isRomanian ? "9 ani" : isPolish ? polishHomeText("9 years") : "9 years"}</option>

                          <option value="10">{isGerman ? "10 Jahre" : isFrench ? "10 ans" : isRomanian ? "10 ani" : isPolish ? polishHomeText("10 years") : "10 years"}</option>

                        </select>

                        {submitAttempted &&
                          !childrenAgeValues[
                            index
                          ] &&
                          errorText(
                            isGerman ? `Bitte wählen Sie das Alter für Kind ${index + 1}` : isFrench ? `Veuillez choisir l’âge de l’enfant ${index + 1}` : isRomanian ? `Selectează vârsta copilului ${index + 1}` : `Please select an age for Child ${index + 1}`
                          )}

                      </div>

                    )
                  )}

                </div>

              </div>

            )}

            {/* Infant Ages */}

            {infantAges.length > 0 && (

              <div className="mb-8 rounded-[22px] border border-orange-100 bg-gradient-to-br from-slate-50 to-orange-50/30 p-5 shadow-sm">

                <h3 className="mb-4 text-base font-bold text-slate-900">
                  <HomeText en="Infant Ages" de="Alter der Kleinkinder" />
                </h3>

                <div className="grid gap-4 md:grid-cols-2">

                  {infantAges.map(
                    (_, index) => (

                      <div key={index}>

                        <select
                          value={
                            infantAgeValues[
                              index
                            ] || ""
                          }
                          className={inputClass(
                            submitAttempted &&
                              !infantAgeValues[
                                index
                              ]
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
                            {isGerman ? `Alter von Baby ${index + 1} auswählen` : isFrench ? `Choisir l’âge du bébé ${index + 1}` : isRomanian ? `Alege vârsta bebelușului ${index + 1}` : `Select Infant ${index + 1} Age`}
                          </option>

                          <option value="1">{isGerman ? "1 Jahr" : isFrench ? "1 an" : isRomanian ? "1 an" : isPolish ? polishHomeText("1 year") : "1 year"}</option>

                          <option value="2">{isGerman ? "2 Jahre" : isFrench ? "2 ans" : isRomanian ? "2 ani" : isPolish ? polishHomeText("2 years") : "2 years"}</option>

                          <option value="3">{isGerman ? "3 Jahre" : isFrench ? "3 ans" : isRomanian ? "3 ani" : isPolish ? polishHomeText("3 years") : "3 years"}</option>

                          <option value="4">{isGerman ? "4 Jahre" : isFrench ? "4 ans" : isRomanian ? "4 ani" : isPolish ? polishHomeText("4 years") : "4 years"}</option>

                        </select>

                        {submitAttempted &&
                          !infantAgeValues[
                            index
                          ] &&
                          errorText(
                            isGerman ? `Bitte wählen Sie das Alter für Baby ${index + 1}` : isFrench ? `Veuillez choisir l’âge du bébé ${index + 1}` : isRomanian ? `Selectează vârsta bebelușului ${index + 1}` : `Please select an age for Infant ${index + 1}`
                          )}

                      </div>

                    )
                  )}

                </div>

              </div>

            )}

            {hasLionPhotoOption && (
              <div className="mb-6 rounded-[22px] border border-orange-200 bg-gradient-to-r from-orange-50 to-white p-5 shadow-sm">
                <label className="flex cursor-pointer items-start gap-3">
                  <input type="checkbox" checked={lionPhotoSelected} onChange={(event) => { setLionPhotoSelected(event.target.checked); if (event.target.checked && lionPhotoCount < 1) setLionPhotoCount(1); }} className="mt-1 h-5 w-5 rounded border-orange-300 accent-orange-500" />
                  <span className="flex-1">
                    <span className="block text-sm font-bold text-[#071a36]"><HomeText en="Photo with the Lion" de="Foto mit dem Löwen" /></span>
                    <span className="mt-1 block text-xs leading-5 text-slate-500"><HomeText en="Optional experience · €10 per person. Adults, children and infants are charged equally." de="Optionales Erlebnis · 10 € pro Person. Erwachsene, Kinder und Babys zahlen den gleichen Preis." /></span>
                  </span>
                  <span className="whitespace-nowrap text-sm font-black text-orange-600">{formatCurrency(10)} <span className="text-xs font-semibold">/ <HomeText en="person" de="Person" /></span></span>
                </label>
                {lionPhotoSelected && (
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-orange-100 pt-4">
                    <label htmlFor="lion-photo-count" className="text-sm font-semibold text-slate-700"><HomeText en="People taking the photo" de="Personen für das Foto" /></label>
                    <input id="lion-photo-count" type="number" min="1" max={Math.max(totalGuests, 1)} value={effectiveLionPhotoCount || 1} onChange={(event) => setLionPhotoCount(Math.max(1, Math.min(totalGuests, Number(event.target.value) || 1)))} className="h-11 w-24 rounded-xl border border-orange-200 bg-white px-3 text-center font-bold text-[#071a36] outline-none focus:border-orange-400" />
                    <span className="w-full text-right text-sm font-black text-orange-600">{formatCurrency(lionPhotoTotal)}</span>
                  </div>
                )}
              </div>
            )}

            {/* Total Guests */}

            <div className="mb-6 flex items-center justify-between rounded-[22px] border border-blue-100 bg-gradient-to-r from-blue-50 to-orange-50/30 px-5 py-4 shadow-sm">

              <span className="text-sm font-semibold text-slate-600">
                <HomeText en="Total Guests" de="Gäste insgesamt" />
              </span>

              <span className="text-xl font-bold text-blue-950">
                {totalGuests}
              </span>

            </div>

            {/* Booking Summary */}

            <div className="mb-8 overflow-hidden rounded-[22px] border border-slate-200 bg-white shadow-sm">

              <div className="border-b border-slate-200 bg-gradient-to-r from-slate-50 to-blue-50/40 px-5 py-4">

                <h3 className="text-lg font-bold text-slate-900">
                  <HomeText en="Booking Summary" de="Buchungsübersicht" />
                </h3>

              </div>

              <div className="space-y-3 p-5 text-sm">

                {effectiveLionPhotoCount > 0 && (
                  <div className="flex items-center justify-between rounded-xl bg-orange-50 px-3 py-2">
                    <span className="font-semibold text-orange-700"><HomeText en="Lion photo" de="Löwenfoto" /> · {effectiveLionPhotoCount} × {formatCurrency(10)}</span>
                    <span className="font-bold text-orange-700">{formatCurrency(lionPhotoTotal)}</span>
                  </div>
                )}

                {slug === "speed-boat" ? (

                  <div className="flex items-center justify-between">

                    <span className="text-slate-500">
                      <HomeText en={`Speedboat: ${chargeableGuests} chargeable guests`} de={`Schnellboot: ${chargeableGuests} zahlende Gäste`} />
</span>

                    <span className="font-semibold text-slate-800">
                      {formatCurrency(baseTotalPrice)}
                    </span>

                  </div>

                                ) : (slug === "luxor-over-day" ||
     slug === "luxor-over-night") &&
     selectedVehicleOption ? (
                  <>
                    <div className="flex items-center justify-between">
                      <span className="text-slate-500">
                        <HomeText en="Vehicle" de="Fahrzeug" />
                      </span>
                      <span className="font-semibold text-slate-800">
                        {isPolish ? polishHomeText(selectedVehicleOption.name) : isFrench ? frenchHomeText(selectedVehicleOption.name) : isRomanian ? romanianHomeText(selectedVehicleOption.name) : selectedVehicleOption.name}
                      </span>
                    </div>

                    <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                      <span className="text-slate-500">
                        <HomeText en={`Adults × ${formatCurrency(selectedVehicleOption.adultPrice)}`} de={`Erwachsene × ${formatCurrency(selectedVehicleOption.adultPrice)}`} />
                      </span>
                      <span className="font-semibold text-slate-800">
                        {formatCurrency(Number(adults || 0) * selectedVehicleOption.adultPrice)}
                      </span>
                    </div>

                    <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                      <span className="text-slate-500">
                        <HomeText en={`Children × ${formatCurrency(selectedVehicleOption.childPrice)}`} de={`Kinder × ${formatCurrency(selectedVehicleOption.childPrice)}`} />
                      </span>
                      <span className="font-semibold text-slate-800">
                        {formatCurrency(Number(children || 0) * selectedVehicleOption.childPrice)}
                      </span>
                    </div>

                    <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                      <span className="text-slate-500">
                        <HomeText en={`Infants × ${formatCurrency(selectedVehicleOption.infantPrice)}`} de={`Kleinkinder × ${formatCurrency(selectedVehicleOption.infantPrice)}`} />
                      </span>
                      <span className="font-semibold text-slate-800">
                        {formatCurrency(Number(infants || 0) * selectedVehicleOption.infantPrice)}
                      </span>
                    </div>
                  </>
                                ) : (slug === "cairo-over-day" ||
     slug === "cairo-over-night") &&
     selectedCairoVehicleOption ? (
                  <>
                    <div className="flex items-center justify-between">
                      <span className="text-slate-500">
                        <HomeText en="Museum" de="Museum" />
                      </span>
                      <span className="font-semibold text-slate-800">
                        {isFrench ? frenchHomeText(selectedCairoOption?.name || "") : isRomanian ? romanianHomeText(selectedCairoOption?.name || "") : selectedCairoOption?.name}
                      </span>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-slate-500">
                        <HomeText en="Vehicle" de="Fahrzeug" />
                      </span>
                      <span className="font-semibold text-slate-800">
                        {selectedVehicle === "bus" ? <HomeText en="Bus" de="Bus" /> : <HomeText en="Van" de="Kleinbus" />}
                      </span>
                    </div>

                    <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                      <span className="text-slate-500">
                        <HomeText en={`Adults × ${formatCurrency(selectedCairoVehicleOption.adultPrice)}`} de={`Erwachsene × ${formatCurrency(selectedCairoVehicleOption.adultPrice)}`} />
                      </span>
                      <span className="font-semibold text-slate-800">
                        {formatCurrency(Number(adults || 0) * selectedCairoVehicleOption.adultPrice)}
                      </span>
                    </div>

                    <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                      <span className="text-slate-500">
                        <HomeText en={`Children × ${formatCurrency(selectedCairoVehicleOption.childPrice)}`} de={`Kinder × ${formatCurrency(selectedCairoVehicleOption.childPrice)}`} />
                      </span>
                      <span className="font-semibold text-slate-800">
                        {formatCurrency(Number(children || 0) * selectedCairoVehicleOption.childPrice)}
                      </span>
                    </div>

                    <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                      <span className="text-slate-500">
                        <HomeText en={`Infants × ${formatCurrency(selectedCairoVehicleOption.infantPrice)}`} de={`Kleinkinder × ${formatCurrency(selectedCairoVehicleOption.infantPrice)}`} />
                      </span>
                      <span className="font-semibold text-slate-800">
                        {formatCurrency(Number(infants || 0) * selectedCairoVehicleOption.infantPrice)}
                      </span>
                    </div>
                  </>
                ) : (

                  <>

                    <div className="flex items-center justify-between border-b border-slate-100 pb-3">

                      <span className="text-slate-500">
                        Adults × {formatCurrency(tour.price)}
                      </span>

                      <span className="font-semibold text-slate-800">{formatCurrency(Number(adults || 0) * tour.price)}</span>

                    </div>

                    <div className="flex items-center justify-between border-b border-slate-100 pb-3">

                      <span className="text-slate-500">
                        Children × {formatCurrency(tour.childPrice)}
                      </span>

                      <span className="font-semibold text-slate-800">{formatCurrency(Number(children || 0) * tour.childPrice)}</span>

                    </div>

                    <div className="flex items-center justify-between border-b border-slate-100 pb-3">

                      <span className="text-slate-500">
                        Infants × {formatCurrency(tour.infantPrice)}
                      </span>

                      <span className="font-semibold text-slate-800">{formatCurrency(Number(infants || 0) * tour.infantPrice)}</span>

                    </div>

                  </>

                )}

                <div className="rounded-xl border border-blue-100 bg-gradient-to-r from-blue-50/80 to-white p-3.5">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-blue-950">
                        <HomeText en="Hotel-area transfer" de="Transferzuschlag für die Hotelregion" />
                      </p>
                      <p className="mt-1 text-xs leading-5 text-slate-500">
                        {hotelAreaSurchargePerPerson === 0
                          ? <HomeText en="Hurghada pickup included" de="Abholung in Hurghada inklusive" />
                          : <HomeText en={`${chargeableGuests} guests × ${formatCurrency(hotelAreaSurchargePerPerson)} per adult/child`} de={`${chargeableGuests} Gäste × ${formatCurrency(hotelAreaSurchargePerPerson)} pro Erwachsenem/Kind`} />}
                      </p>
                    </div>
                    <span className="shrink-0 text-base font-extrabold tabular-nums text-blue-950">
                      {hotelAreaSurcharge === 0 ? <HomeText en="Included" de="Inklusive" /> : formatCurrency(hotelAreaSurcharge)}
                    </span>
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-slate-200 pt-4">

                  <span className="text-base font-bold text-slate-900">
                    <HomeText en="Total Price" de="Gesamtpreis" />
                  </span>

                  <span className="text-2xl font-bold text-orange-500">
                    {formatCurrency(finalTotalPrice)}
                  </span>

                </div>

              </div>

            </div>

            {/* Professional promo code field */}
            <section className="mb-8 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
              <div className="flex items-center gap-3 border-b border-slate-100 bg-gradient-to-r from-blue-50/80 to-white px-4 py-4 sm:px-5">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-950 text-white shadow-sm"><span className="text-lg font-bold">%</span></span>
                <div><h3 className="text-sm font-extrabold text-blue-950"><HomeText en="Have a promo code?" de="Haben Sie einen Gutscheincode?" /></h3><p className="mt-0.5 text-xs text-slate-500"><HomeText en="Enter your code to unlock a special discount." de="Geben Sie Ihren Code ein und sichern Sie sich einen Rabatt." /></p></div>
              </div>
              <div className="p-4 sm:p-5">
                <div className="flex flex-col gap-2 sm:flex-row">
                  <div className="relative min-w-0 flex-1"><input type="text" value={promoCode} onChange={(e) => { setPromoCode(e.target.value.toUpperCase()); setPromoDiscountPercent(null); setPromoFixedAmount(null); setPromoMessage(""); setPromoMessageType(""); }} onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); void applyPromoCode(); } }} placeholder={isItalian ? "Inserisci il codice promozionale" : isGerman ? "Gutscheincode eingeben" : isFrench ? "Saisir le code promo" : isRomanian ? "Introdu codul promoțional" : isPolish ? polishHomeText("Enter promo code") : "Enter promo code"} maxLength={40} autoComplete="off" className="min-h-[50px] w-full rounded-xl border border-slate-200 bg-slate-50 px-4 text-sm font-bold uppercase tracking-wider text-blue-950 outline-none transition placeholder:font-medium placeholder:normal-case placeholder:tracking-normal placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100" /></div>
                  <button type="button" onClick={() => void applyPromoCode()} disabled={promoLoading || !promoCode.trim()} className="min-h-[50px] rounded-xl bg-blue-950 px-6 text-sm font-extrabold text-white shadow-sm transition hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-50">{promoLoading ? (isGerman ? "Prüfen…" : isFrench ? "Vérification…" : isRomanian ? "Se verifică…" : isPolish ? polishHomeText("Checking…") : "Checking…") : (isGerman ? "Code anwenden" : isFrench ? "Appliquer le code" : isRomanian ? "Aplică codul" : isPolish ? polishHomeText("Apply code") : "Apply code")}</button>
                </div>
                {promoMessage && <p className={`mt-3 flex items-center gap-2 text-xs font-bold ${promoMessageType === "success" ? "text-emerald-700" : "text-red-600"}`}><span className={`flex h-5 w-5 items-center justify-center rounded-full ${promoMessageType === "success" ? "bg-emerald-100" : "bg-red-100"}`}>{promoMessageType === "success" ? "✓" : "!"}</span>{promoMessage}</p>}
                {(promoDiscountPercent !== null || promoFixedAmount !== null) && <><div className="mt-4 flex items-center justify-between rounded-xl border border-emerald-100 bg-emerald-50 px-3.5 py-3"><span className="text-sm font-semibold text-emerald-800">{promoCode} · {promoDiscountPercent !== null ? `${promoDiscountPercent}% off` : `${formatCurrency(Number(promoFixedAmount))} off`}</span><button type="button" onClick={() => { setPromoCode(""); setPromoDiscountPercent(null); setPromoFixedAmount(null); setPromoMessage(""); setPromoMessageType(""); }} className="text-xs font-bold text-emerald-800 underline underline-offset-2"><HomeText en="Remove" de="Entfernen" /></button></div><div className="mt-4 space-y-2 border-t border-dashed border-slate-200 pt-4 text-sm"><div className="flex items-center justify-between text-slate-500"><span><HomeText en="Subtotal" de="Zwischensumme" /></span><span>{formatCurrency(totalPrice)}</span></div><div className="flex items-center justify-between font-semibold text-emerald-700"><span>{promoCode} ({promoDiscountPercent !== null ? `${promoDiscountPercent}%` : `${formatCurrency(Number(promoFixedAmount))}`} <HomeText en="off" de="Rabatt" />)</span><span>−{formatCurrency(promoDiscountAmount)}</span></div></div></>}
              </div>
            </section>

            {passportRequired && (
              <div className="mb-6 rounded-2xl border border-slate-200 bg-white p-4 sm:p-5">
                <label htmlFor="preferred-guide-language" className={labelClass}>Guide Language</label>
                <GuideLanguageSelect
                  id="preferred-guide-language"
                  value={guideLanguage}
                  onChange={setGuideLanguage}
                  invalid={submitAttempted && !guideLanguage}
                />
                {submitAttempted && !guideLanguage && errorText("Please choose a guide language.")}
              </div>
            )}

            {passportRequired && (
              <PassportUploadSection
                passengerCount={totalGuests}
                files={passportFiles}
                onChange={setPassportFiles}
                showErrors={submitAttempted}
                locale={isGerman ? "de" : isFrench ? "fr" : isRomanian ? "ro" : isRussian ? "ru" : isItalian ? "it" : isPolish ? "pl" : "en"}
              />
            )}

            {/* Additional Information */}

            <div className="mb-8">

              <div className="mb-6 flex items-center gap-3 border-b border-slate-100 pb-5">

                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-950 to-blue-800 text-white shadow-md shadow-blue-900/15">

                  <span className="text-sm font-bold">
                    05
                  </span>

                </div>

                <div>

                  <h2 className="text-xl font-bold text-slate-900">
                    <HomeText en="Additional Information" de="Zusätzliche Informationen" />
                  </h2>

                  <p className="text-sm text-slate-500">
                    <HomeText en="Anything else we should know" de="Gibt es noch etwas, das wir wissen sollten?" />
                  </p>

                </div>

              </div>

              <label className={labelClass}>
                <HomeText en="Special Requests / Notes" de="Besondere Wünsche / Hinweise" />
              </label>

              <textarea
                rows={5}
                placeholder={isItalian ? "Hai richieste particolari?" : isGerman ? "Haben Sie besondere Wünsche?" : isFrench ? "Indiquez-nous vos demandes particulières…" : isRomanian ? "Spune-ne dacă ai solicitări speciale..." : isPolish ? polishHomeText("Let us know if you have any special requests...") : "Let us know if you have any special requests..."}
                value={notes}
                onChange={(e) =>
                  setNotes(
                    e.target.value
                  )
                }
                className={inputClass(false)}
              />

            </div>

            <div className={`mb-6 rounded-2xl border p-4 ${submitAttempted && !termsAccepted ? "border-red-300 bg-red-50" : "border-slate-200 bg-slate-50"}`}>
              <label className="flex cursor-pointer items-start gap-3 text-sm leading-6 text-slate-700">
                <input
                  type="checkbox"
                  checked={termsAccepted}
                  onChange={(event) => setTermsAccepted(event.target.checked)}
                  className="mt-1 h-5 w-5 shrink-0 accent-[#071a36]"
                />
                <span>
                  {isGerman ? "Ich habe die " : isFrench ? "J’ai lu et j’accepte les " : isRomanian ? "Am citit și sunt de acord cu " : isRussian ? "Я прочитал(а) и принимаю " : isItalian ? "Ho letto e accetto i " : isPolish ? polishHomeText("I have read and agree to the ") : "I have read and agree to the "}
                  <a href={`${typeof params.locale === "string" && params.locale !== "en" ? `/${params.locale}` : ""}/booking-terms`} target="_blank" rel="noopener noreferrer" className="font-extrabold text-[#071a36] underline underline-offset-4 hover:text-orange-600">
                    {isGerman ? "Buchungsbedingungen" : isFrench ? "conditions de réservation" : isRomanian ? "termenii și condițiile de rezervare" : isRussian ? "условия бронирования" : isItalian ? "termini e condizioni di prenotazione" : isPolish ? polishHomeText("Booking Terms & Conditions") : "Booking Terms & Conditions"}
                  </a>
                </span>
              </label>
              {submitAttempted && !termsAccepted && (
                <p className="mt-2 text-sm font-semibold text-red-600">
                  {isGerman ? "Bitte akzeptieren Sie die Buchungsbedingungen." : isFrench ? "Veuillez accepter les conditions de réservation." : isRomanian ? "Vă rugăm să acceptați termenii rezervării." : isRussian ? "Пожалуйста, примите условия бронирования." : isItalian ? "Accetta i termini e le condizioni di prenotazione." : isPolish ? polishHomeText("Please accept the booking terms to continue.") : "Please accept the booking terms to continue."}
                </p>
              )}
            </div>

            {submitAttempted &&
              !isFormValid && (

                <div className="mb-6 rounded-2xl border border-red-100 bg-red-50 p-4 text-sm font-semibold text-red-700">

                  <HomeText en="Please complete the required fields highlighted above before sending your booking request" de="Bitte füllen Sie die oben markierten Pflichtfelder aus, bevor Sie Ihre Buchungsanfrage senden." />

                </div>

              )}

            {/* Submit Button */}

            <button
              type="button"
              onClick={handleSubmit}
              disabled={(tour.available as boolean | undefined) === false}
              className="group relative mt-2 flex w-full items-center justify-center gap-3 overflow-hidden rounded-2xl bg-orange-500 px-6 py-4.5 text-base font-bold text-white shadow-lg shadow-orange-500/20 transition-all duration-200 hover:bg-orange-600 hover:shadow-xl hover:shadow-orange-500/25 active:scale-[0.99] disabled:cursor-not-allowed disabled:bg-slate-400"
            >

              <span className="absolute inset-0 bg-gradient-to-r from-orange-500 via-orange-500 to-orange-400 opacity-0 transition-opacity duration-200 group-hover:opacity-100" />

              <span className="relative">
                {(tour.available as boolean | undefined) === false ? <HomeText en="This tour is currently unavailable" de="Diese Tour ist derzeit nicht verfügbar" /> : <HomeText en="Confirm Booking Request" de="Buchungsanfrage bestätigen" />}
              </span>

              <span className="relative text-lg transition-transform duration-200 group-hover:translate-x-1">
                →
              </span>

            </button>

            <p className="mt-4 text-center text-xs text-slate-400">
              <HomeText en="Your booking request will be sent securely to our reservations team for confirmation" de="Ihre Buchungsanfrage wird sicher an unser Reservierungsteam zur Bestätigung übermittelt." />
            </p>

          </div>

          {/* Summary */}

          <div>

            <div className="sticky top-8 overflow-hidden rounded-[28px] border border-slate-200/80 bg-white shadow-[0_25px_70px_-35px_rgba(15,23,42,0.4)]">

              <div className="relative overflow-hidden bg-gradient-to-br from-blue-950 via-blue-900 to-blue-800 p-6 text-white">

                <div className="absolute -right-10 -top-10 h-28 w-28 rounded-full bg-orange-500/10 blur-xl" />

                <div className="absolute -bottom-12 left-10 h-24 w-24 rounded-full bg-white/5 blur-xl" />

                <div className="relative">

                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-blue-200">
                    <HomeText en="Your Reservation" de="Ihre Reservierung" />
                  </p>

                  <h3 className="mt-2 text-2xl font-bold">
                    <HomeText en="Tour Summary" de="Tourübersicht" />
                  </h3>

                </div>

              </div>

              <div className="space-y-4 p-6">

                <div className="rounded-[20px] border border-slate-100 bg-slate-50 p-4">

                  <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-slate-400">
                    <HomeText en="Tour" de="Ausflug" />
                  </p>

                  <p className="font-bold leading-6 text-slate-900">
                    {isPolish ? polishTourCopy(tour.slug, "name", tour.name) : tour.name}
                  </p>

                </div>

                <div className="relative overflow-hidden rounded-[20px] border border-orange-200/70 bg-gradient-to-br from-orange-50 to-blue-50/60 p-4">

                  <div className="absolute -right-8 -top-8 h-20 w-20 rounded-full bg-orange-400/10 blur-xl" />

                  <div className="relative">

                    <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-orange-500">
                      <HomeText en="Total Price" de="Gesamtpreis" />
                    </p>

                    <p className="text-3xl font-bold text-blue-950">
                      {formatCurrency(finalTotalPrice)}
                    </p>

                  </div>

                </div>

                <div className="grid grid-cols-2 gap-3">

                  <div className="rounded-[20px] border border-slate-100 bg-slate-50 p-4">

                    <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-slate-400">
                      <HomeText en="Guests" de="Gäste" />
                    </p>

                    <p className="text-xl font-bold text-slate-900">
                      {totalGuests}
                    </p>

                  </div>

                  <div className="rounded-[20px] border border-slate-100 bg-slate-50 p-4">

                    <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-slate-400">
                      <HomeText en="Type" de="Art" />
                    </p>

                    <p className="font-bold text-slate-900">
                      {tour.type}
                    </p>

                  </div>

                </div>

                <div className="rounded-[20px] border border-slate-200 p-5">

                  <p className="mb-4 text-sm font-bold text-slate-900">
                    <HomeText en="What's Included" de="Was ist inklusive?" />
                  </p>

                  <ul className="space-y-3">

                    {tour.included.map(
                      (item) => (

                        <li
                          key={item}
                          className="flex items-start gap-3 text-sm text-slate-600"
                        >

                          <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-green-100 text-xs font-bold text-green-700">
                            ✓
                          </span>

                          <span>
                            {item}
                          </span>

                        </li>

                      )
                    )}

                  </ul>

                </div>

                <div className="rounded-[20px] border border-blue-100 bg-gradient-to-br from-blue-50 to-orange-50/30 p-4">

                  <p className="text-sm font-semibold leading-6 text-blue-950">
                    <HomeText en="Your request will be reviewed by our team and confirmed with you shortly" de="Unser Team prüft Ihre Anfrage und bestätigt sie Ihnen in Kürze." />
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