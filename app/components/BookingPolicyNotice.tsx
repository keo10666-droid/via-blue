"use client";

import Link from "next/link";
import { useSiteLocale } from "./LocaleProvider";

const copy = {
  en: { title: "Important booking policies", cancel: "Free cancellation up to 24 hours before pickup.", wait: "Your vehicle waits up to 10 minutes at the hotel reception after the confirmed pickup time.", missed: "If you are delayed or cannot reach reception, contact Via Blue immediately.", link: "Read full Booking Terms & Conditions" },
  de: { title: "Wichtige Buchungsbedingungen", cancel: "Kostenlose Stornierung bis 24 Stunden vor der Abholung.", wait: "Ihr Fahrzeug wartet nach der bestätigten Abholzeit bis zu 10 Minuten an der Hotelrezeption.", missed: "Wenn Sie sich verspäten oder die Rezeption nicht erreichen können, kontaktieren Sie Via Blue sofort.", link: "Alle Buchungsbedingungen lesen" },
  fr: { title: "Conditions de réservation importantes", cancel: "Annulation gratuite jusqu’à 24 heures avant la prise en charge.", wait: "Votre véhicule attend jusqu’à 10 minutes à la réception de l’hôtel après l’heure de prise en charge confirmée.", missed: "En cas de retard ou si vous ne pouvez pas rejoindre la réception, contactez immédiatement Via Blue.", link: "Lire toutes les conditions de réservation" },
  ro: { title: "Condiții importante de rezervare", cancel: "Anulare gratuită cu până la 24 de ore înainte de preluare.", wait: "Vehiculul vă așteaptă până la 10 minute la recepția hotelului după ora confirmată de preluare.", missed: "Dacă întârziați sau nu puteți ajunge la recepție, contactați imediat Via Blue.", link: "Citiți termenii și condițiile complete" },
  ru: { title: "Важные условия бронирования", cancel: "Бесплатная отмена не позднее чем за 24 часа до трансфера.", wait: "Автомобиль ожидает вас у стойки регистрации отеля до 10 минут после подтверждённого времени подачи.", missed: "Если вы задерживаетесь или не можете подойти к стойке регистрации, немедленно свяжитесь с Via Blue.", link: "Читать полные условия бронирования" },
  it: { title: "Condizioni importanti di prenotazione", cancel: "Cancellazione gratuita fino a 24 ore prima del prelievo.", wait: "Il veicolo attende alla reception dell’hotel fino a 10 minuti dopo l’orario di prelievo confermato.", missed: "Se sei in ritardo o non puoi raggiungere la reception, contatta subito Via Blue.", link: "Leggi tutti i termini e le condizioni" },
  pl: { title: "Ważne zasady rezerwacji", cancel: "Bezpłatne anulowanie do 24 godzin przed odbiorem.", wait: "Pojazd czeka przy recepcji hotelu maksymalnie 10 minut po potwierdzonej godzinie odbioru.", missed: "Jeśli się spóźnisz lub nie możesz dotrzeć do recepcji, natychmiast skontaktuj się z Via Blue.", link: "Przeczytaj pełny regulamin rezerwacji" },
} as const;

export default function BookingPolicyNotice() {
  const { locale } = useSiteLocale();
  const t = copy[locale] || copy.en;
  const href = locale === "en" ? "/booking-terms" : `/${locale}/booking-terms`;
  return (
    <aside className="mt-8 rounded-2xl border border-blue-100 bg-blue-50/70 p-5 sm:p-6">
      <h2 className="text-base font-extrabold text-[#071a36]">{t.title}</h2>
      <ul className="mt-3 space-y-2 text-sm leading-6 text-slate-700">
        <li>• {t.cancel}</li>
        <li>• {t.wait}</li>
        <li>• {t.missed}</li>
      </ul>
      <Link href={href} className="mt-4 inline-flex text-sm font-bold text-blue-900 underline decoration-blue-300 underline-offset-4 hover:text-orange-600">{t.link}</Link>
    </aside>
  );
}
