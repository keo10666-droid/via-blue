import type { Metadata } from "next";
import Link from "next/link";
import { getLocalizedSeo } from "@/lib/localeMetadata";

export async function generateMetadata(): Promise<Metadata> {
  const seo = await getLocalizedSeo("/booking-terms");
  const title = seo.locale === "pl" ? "Warunki rezerwacji" : seo.locale === "de" ? "Buchungsbedingungen" : seo.locale === "fr" ? "Conditions de réservation" : seo.locale === "ro" ? "Termeni și condiții de rezervare" : seo.locale === "ru" ? "Условия бронирования" : seo.locale === "it" ? "Termini e condizioni di prenotazione" : "Booking Terms & Conditions";
  return { title: `${title} | Via Blue`, description: title };
}

const content = {
  en: {
    title: "Booking Terms & Conditions", intro: "Please read these terms carefully before confirming a booking with Via Blue.",
    sections: [
      ["1. Booking requests and confirmation", "Submitting a booking request does not by itself guarantee availability. Your booking is confirmed only after Via Blue sends you a confirmation. Please provide accurate contact details, hotel name, room number and requested date, and check your confirmation for the final pickup time and meeting point."],
      ["2. Pickup and waiting time", "Please be ready at your hotel reception at the confirmed pickup time. The vehicle will wait for up to 10 minutes from that time. If you have not arrived at reception within those 10 minutes, the driver may leave and the booking may be treated as a no-show. In that case, the service is generally non-refundable. If you are delayed or cannot reach reception, contact Via Blue immediately using the contact details in your booking confirmation. A different waiting arrangement is valid only if Via Blue confirms it."],
      ["3. Customer cancellations", "You may cancel free of charge up to 24 hours before the confirmed pickup time. Cancellations made less than 24 hours before pickup are generally non-refundable, unless Via Blue approves an exception or applicable consumer law provides otherwise. Please send cancellation requests directly to Via Blue and wait for written acknowledgement."],
      ["4. Changes and no-shows", "Requests to change the date, pickup time, guest numbers or service are subject to availability and must be confirmed by Via Blue. If a guest does not appear at the agreed pickup point within the 10-minute waiting period and has not contacted Via Blue, the booking may be marked as a no-show and is generally non-refundable."],
      ["5. Cancellation by Via Blue, weather and safety", "Some activities depend on weather, sea conditions, operator decisions or safety requirements. Via Blue or the activity operator may postpone, modify or cancel a service when conditions make it unsafe or unavailable. If Via Blue cancels and you do not accept a suitable alternative date or service, you will receive a full refund for the cancelled service. Any refund or alternative will be communicated by Via Blue."],
      ["6. Itinerary and third-party services", "Schedules, routes, activity order and estimated return times may change due to traffic, weather, operational requirements or local conditions. Certain activities are operated by third-party providers; their safety instructions and operating rules also apply. Optional extras are not included unless they are clearly listed in your booking."],
      ["7. Guest responsibilities and safety", "Guests must follow instructions from guides, drivers, captains and activity staff, arrive with any required documents, and disclose relevant requirements before the activity. Via Blue may refuse participation where a guest's conduct or condition creates a safety risk, subject to applicable law and the circumstances."],
      ["8. Personal belongings", "Please take care of your personal belongings during transfers and activities. Via Blue cannot guarantee the recovery of items left behind, but please contact us promptly if something is missing."],
      ["9. Contact and applicable rights", "For cancellation, delays, pickup questions or booking changes, use the contact details in your confirmation or contact Via Blue through the website. These terms do not limit any mandatory rights you may have under applicable consumer protection laws."],
    ],
    back: "Back to tours", note: "Last updated: 6 December 2026"
  },
  de: {
    title: "Buchungsbedingungen", intro: "Bitte lesen Sie diese Bedingungen sorgfältig durch, bevor Sie eine Buchung bei Via Blue bestätigen.",
    sections: [
      ["1. Buchungsanfragen und Bestätigung", "Eine Buchungsanfrage garantiert noch keine Verfügbarkeit. Ihre Buchung ist erst bestätigt, wenn Via Blue Ihnen eine Bestätigung sendet. Bitte geben Sie korrekte Kontaktdaten, Hotelname, Zimmernummer und Wunschtermin an. Prüfen Sie in der Bestätigung die endgültige Abholzeit und den Treffpunkt."],
      ["2. Abholung und Wartezeit", "Bitte seien Sie zur bestätigten Abholzeit an der Hotelrezeption bereit. Das Fahrzeug wartet ab dieser Zeit bis zu 10 Minuten. Wenn Sie innerhalb dieser 10 Minuten nicht an der Rezeption erscheinen, darf der Fahrer abfahren und die Buchung kann als Nichterscheinen gelten. In diesem Fall ist die Leistung grundsätzlich nicht erstattungsfähig. Bei Verspätung oder wenn Sie die Rezeption nicht erreichen können, kontaktieren Sie Via Blue sofort über die Angaben in Ihrer Buchungsbestätigung. Eine andere Wartevereinbarung gilt nur nach Bestätigung durch Via Blue."],
      ["3. Stornierung durch den Kunden", "Bis 24 Stunden vor der bestätigten Abholzeit können Sie kostenlos stornieren. Bei einer Stornierung weniger als 24 Stunden vor der Abholung erfolgt grundsätzlich keine Rückerstattung, sofern Via Blue keine Ausnahme genehmigt oder zwingendes Verbraucherrecht nichts anderes vorsieht. Senden Sie Ihre Stornierung direkt an Via Blue und warten Sie auf eine schriftliche Bestätigung."],
      ["4. Änderungen und Nichterscheinen", "Änderungen von Datum, Abholzeit, Gästezahl oder Leistung sind von der Verfügbarkeit abhängig und müssen von Via Blue bestätigt werden. Erscheint ein Gast innerhalb der 10-minütigen Wartezeit nicht am vereinbarten Abholpunkt und hat Via Blue nicht kontaktiert, kann die Buchung als Nichterscheinen markiert werden und ist grundsätzlich nicht erstattungsfähig."],
      ["5. Stornierung durch Via Blue, Wetter und Sicherheit", "Einige Aktivitäten hängen vom Wetter, den Seebedingungen, Entscheidungen des Veranstalters oder Sicherheitsanforderungen ab. Via Blue oder der Aktivitätsanbieter kann eine Leistung verschieben, ändern oder stornieren, wenn sie unsicher oder nicht verfügbar ist. Storniert Via Blue und nehmen Sie keinen geeigneten Alternativtermin oder keine alternative Leistung an, erhalten Sie eine vollständige Rückerstattung für die stornierte Leistung."],
      ["6. Ablauf und Drittanbieter", "Zeitpläne, Routen, Reihenfolge der Aktivitäten und voraussichtliche Rückkehrzeiten können sich aufgrund von Verkehr, Wetter, betrieblichen Anforderungen oder örtlichen Bedingungen ändern. Für Aktivitäten von Drittanbietern gelten auch deren Sicherheitsanweisungen und Betriebsregeln. Optionale Extras sind nur enthalten, wenn sie ausdrücklich in Ihrer Buchung aufgeführt sind."],
      ["7. Pflichten der Gäste und Sicherheit", "Gäste müssen den Anweisungen von Reiseleitern, Fahrern, Kapitänen und Aktivitätspersonal folgen, erforderliche Dokumente mitbringen und relevante Anforderungen vor der Aktivität mitteilen. Via Blue kann die Teilnahme ablehnen, wenn das Verhalten oder der Zustand eines Gastes ein Sicherheitsrisiko darstellt, vorbehaltlich geltenden Rechts."],
      ["8. Persönliche Gegenstände", "Bitte achten Sie während Transfers und Aktivitäten auf Ihre persönlichen Gegenstände. Via Blue kann die Wiederbeschaffung zurückgelassener Gegenstände nicht garantieren. Kontaktieren Sie uns bitte umgehend, falls etwas fehlt."],
      ["9. Kontakt und gesetzliche Rechte", "Bei Stornierungen, Verspätungen, Fragen zur Abholung oder Buchungsänderungen nutzen Sie bitte die Kontaktdaten in Ihrer Bestätigung oder kontaktieren Sie Via Blue über die Website. Diese Bedingungen schränken zwingende Rechte aus geltenden Verbraucherschutzgesetzen nicht ein."],
    ],
    back: "Zurück zu den Ausflügen", note: "Zuletzt aktualisiert: 6. Dezember 2026"
  },
  fr: {
    title: "Conditions générales de réservation", intro: "Veuillez lire attentivement ces conditions avant de confirmer une réservation auprès de Via Blue.",
    sections: [
      ["1. Demandes et confirmation", "L’envoi d’une demande ne garantit pas à lui seul la disponibilité. Votre réservation est confirmée uniquement lorsque Via Blue vous envoie une confirmation. Veuillez fournir des coordonnées exactes, le nom de l’hôtel, le numéro de chambre et la date souhaitée. Vérifiez l’heure de prise en charge et le point de rendez-vous indiqués dans la confirmation."],
      ["2. Prise en charge et délai d’attente", "Veuillez être prêt à la réception de votre hôtel à l’heure confirmée. Le véhicule attend jusqu’à 10 minutes à partir de cette heure. Si vous n’êtes pas arrivé à la réception dans ce délai, le chauffeur peut partir et la réservation peut être considérée comme une absence. Le service est alors généralement non remboursable. En cas de retard ou si vous ne pouvez pas rejoindre la réception, contactez immédiatement Via Blue aux coordonnées figurant dans votre confirmation. Tout autre arrangement d’attente doit être confirmé par Via Blue."],
      ["3. Annulation par le client", "L’annulation est gratuite jusqu’à 24 heures avant l’heure de prise en charge confirmée. Toute annulation effectuée moins de 24 heures avant la prise en charge est généralement non remboursable, sauf exception approuvée par Via Blue ou disposition impérative du droit de la consommation. Envoyez votre demande directement à Via Blue et attendez un accusé de réception écrit."],
      ["4. Modifications et absence", "Toute demande de modification de date, d’heure, de nombre de participants ou de service dépend des disponibilités et doit être confirmée par Via Blue. Si un participant ne se présente pas au point de prise en charge convenu dans le délai d’attente de 10 minutes et n’a pas contacté Via Blue, la réservation peut être marquée comme absence et n’est généralement pas remboursable."],
      ["5. Annulation par Via Blue, météo et sécurité", "Certaines activités dépendent de la météo, de l’état de la mer, des décisions de l’opérateur ou des exigences de sécurité. Via Blue ou le prestataire peut reporter, modifier ou annuler un service si les conditions le rendent dangereux ou indisponible. Si Via Blue annule et que vous n’acceptez pas une autre date ou prestation appropriée, vous recevrez un remboursement intégral du service annulé."],
      ["6. Itinéraire et prestataires tiers", "Les horaires, itinéraires, ordre des activités et heures de retour estimées peuvent changer en raison de la circulation, de la météo, de contraintes opérationnelles ou de conditions locales. Les consignes de sécurité et règles des prestataires tiers s’appliquent également. Les options supplémentaires ne sont incluses que si elles figurent clairement dans votre réservation."],
      ["7. Responsabilités des participants et sécurité", "Les participants doivent suivre les instructions des guides, chauffeurs, capitaines et équipes d’activité, apporter les documents requis et signaler leurs besoins avant l’activité. Via Blue peut refuser la participation lorsqu’un comportement ou un état présente un risque pour la sécurité, sous réserve du droit applicable."],
      ["8. Effets personnels", "Veuillez surveiller vos effets personnels pendant les transferts et les activités. Via Blue ne peut garantir la récupération des objets oubliés. Contactez-nous rapidement si un objet manque."],
      ["9. Contact et droits applicables", "Pour toute annulation, retard, question de prise en charge ou modification, utilisez les coordonnées figurant dans votre confirmation ou contactez Via Blue via le site. Ces conditions ne limitent aucun droit impératif prévu par les lois applicables de protection des consommateurs."],
    ],
    back: "Retour aux excursions", note: "Dernière mise à jour : 6 décembre 2026"
  },
  ro: {
    title: "Termeni și condiții de rezervare", intro: "Vă rugăm să citiți cu atenție acești termeni înainte de a confirma o rezervare la Via Blue.",
    sections: [
      ["1. Cereri și confirmarea rezervării", "Trimiterea unei cereri nu garantează automat disponibilitatea. Rezervarea este confirmată numai după ce Via Blue vă trimite o confirmare. Furnizați date de contact corecte, numele hotelului, numărul camerei și data solicitată. Verificați în confirmare ora finală de preluare și punctul de întâlnire."],
      ["2. Preluare și timp de așteptare", "Vă rugăm să fiți pregătit la recepția hotelului la ora confirmată. Vehiculul va aștepta până la 10 minute de la acea oră. Dacă nu ajungeți la recepție în acest interval, șoferul poate pleca, iar rezervarea poate fi considerată neprezentare. În acest caz, serviciul nu este, în general, rambursabil. Dacă întârziați sau nu puteți ajunge la recepție, contactați imediat Via Blue folosind datele din confirmare. Orice alt aranjament de așteptare trebuie confirmat de Via Blue."],
      ["3. Anularea de către client", "Puteți anula gratuit cu până la 24 de ore înainte de ora confirmată de preluare. Anulările efectuate cu mai puțin de 24 de ore înainte sunt, în general, nerambursabile, cu excepția cazului în care Via Blue aprobă o excepție sau legislația obligatorie privind consumatorii prevede altfel. Trimiteți cererea direct către Via Blue și așteptați confirmarea scrisă."],
      ["4. Modificări și neprezentare", "Modificările datei, orei de preluare, numărului de participanți sau serviciului depind de disponibilitate și trebuie confirmate de Via Blue. Dacă un participant nu apare la punctul convenit în intervalul de așteptare de 10 minute și nu a contactat Via Blue, rezervarea poate fi marcată ca neprezentare și, în general, nu este rambursabilă."],
      ["5. Anularea de către Via Blue, vreme și siguranță", "Unele activități depind de vreme, condițiile mării, deciziile operatorului sau cerințele de siguranță. Via Blue sau operatorul poate amâna, modifica sau anula un serviciu dacă acesta devine nesigur sau indisponibil. Dacă Via Blue anulează și nu acceptați o alternativă potrivită, veți primi rambursarea integrală pentru serviciul anulat."],
      ["6. Itinerariu și furnizori terți", "Programul, traseele, ordinea activităților și orele estimate de întoarcere se pot schimba din cauza traficului, vremii, cerințelor operaționale sau condițiilor locale. Se aplică și instrucțiunile de siguranță și regulile furnizorilor terți. Opțiunile suplimentare sunt incluse numai dacă sunt menționate clar în rezervare."],
      ["7. Responsabilitățile oaspeților și siguranța", "Oaspeții trebuie să respecte instrucțiunile ghizilor, șoferilor, căpitanilor și personalului, să aibă documentele necesare și să comunice cerințele relevante înainte de activitate. Via Blue poate refuza participarea dacă comportamentul sau starea unui oaspete creează un risc de siguranță, în limitele legii aplicabile."],
      ["8. Bunuri personale", "Vă rugăm să aveți grijă de bunurile personale în timpul transferurilor și activităților. Via Blue nu poate garanta recuperarea obiectelor uitate; contactați-ne cât mai repede dacă lipsește ceva."],
      ["9. Contact și drepturi legale", "Pentru anulări, întârzieri, întrebări despre preluare sau modificări, folosiți datele din confirmare sau contactați Via Blue prin site. Acești termeni nu limitează drepturile obligatorii acordate de legislația aplicabilă privind protecția consumatorilor."],
    ],
    back: "Înapoi la excursii", note: "Ultima actualizare: 6 decembrie 2026"
  },
  ru: {
    title: "Условия бронирования", intro: "Пожалуйста, внимательно ознакомьтесь с условиями перед подтверждением бронирования в Via Blue.",
    sections: [
      ["1. Заявка и подтверждение", "Отправка заявки сама по себе не гарантирует наличие мест. Бронирование считается подтверждённым только после получения подтверждения от Via Blue. Укажите точные контактные данные, название отеля, номер комнаты и желаемую дату. Проверьте окончательное время подачи и место встречи в подтверждении."],
      ["2. Подача автомобиля и ожидание", "Пожалуйста, будьте готовы у стойки регистрации отеля к подтверждённому времени подачи. Автомобиль ожидает до 10 минут с этого времени. Если вы не подошли к стойке в течение 10 минут, водитель может уехать, а бронирование может быть отмечено как неявка. В таком случае услуга, как правило, не возвращается. Если вы задерживаетесь или не можете подойти к стойке, немедленно свяжитесь с Via Blue по контактам из подтверждения. Другой порядок ожидания действует только после подтверждения Via Blue."],
      ["3. Отмена клиентом", "Бесплатная отмена возможна не позднее чем за 24 часа до подтверждённого времени подачи. При отмене менее чем за 24 часа до подачи оплата, как правило, не возвращается, если Via Blue не одобрит исключение или обязательное законодательство о защите потребителей не предусматривает иное. Направьте запрос на отмену напрямую в Via Blue и дождитесь письменного подтверждения."],
      ["4. Изменения и неявка", "Изменение даты, времени подачи, количества гостей или услуги зависит от наличия мест и должно быть подтверждено Via Blue. Если гость не появился в согласованном месте в течение 10 минут ожидания и не связался с Via Blue, бронирование может быть отмечено как неявка и, как правило, не подлежит возврату."],
      ["5. Отмена Via Blue, погода и безопасность", "Некоторые мероприятия зависят от погоды, состояния моря, решений оператора и требований безопасности. Via Blue или оператор может перенести, изменить или отменить услугу, если условия делают её небезопасной или недоступной. Если Via Blue отменяет услугу, а вы не принимаете подходящую альтернативу, вам возвращается полная стоимость отменённой услуги."],
      ["6. Маршрут и сторонние операторы", "Расписание, маршруты, порядок мероприятий и примерное время возвращения могут измениться из-за дорожной ситуации, погоды, рабочих требований или местных условий. Также действуют правила и инструкции по безопасности сторонних операторов. Дополнительные опции включены только в том случае, если они прямо указаны в бронировании."],
      ["7. Обязанности гостей и безопасность", "Гости обязаны соблюдать инструкции гидов, водителей, капитанов и персонала, иметь необходимые документы и заранее сообщать о важных требованиях. Via Blue может отказать в участии, если поведение или состояние гостя создаёт угрозу безопасности, с учётом применимого законодательства."],
      ["8. Личные вещи", "Пожалуйста, следите за личными вещами во время трансферов и мероприятий. Via Blue не может гарантировать возврат забытых вещей; если что-то пропало, свяжитесь с нами как можно скорее."],
      ["9. Контакты и законные права", "Для отмены, сообщения об опоздании, вопросов о подаче или изменения бронирования используйте контакты из подтверждения или свяжитесь с Via Blue через сайт. Эти условия не ограничивают обязательные права, предоставленные применимым законодательством о защите потребителей."],
    ],
    back: "Назад к экскурсиям", note: "Обновлено: 6 декабря 2026 г."
  },
  it: {
    title: "Termini e condizioni di prenotazione", intro: "Leggi attentamente queste condizioni prima di confermare una prenotazione con Via Blue.",
    sections: [
      ["1. Richieste e conferma", "L’invio di una richiesta non garantisce automaticamente la disponibilità. La prenotazione è confermata solo quando Via Blue invia una conferma. Inserisci dati di contatto corretti, nome dell’hotel, numero della camera e data richiesta. Controlla nella conferma l’orario definitivo del prelievo e il punto d’incontro."],
      ["2. Prelievo e tempo di attesa", "Presentati alla reception dell’hotel all’orario di prelievo confermato. Il veicolo attende fino a 10 minuti da quell’orario. Se non arrivi alla reception entro questi 10 minuti, l’autista può partire e la prenotazione può essere considerata una mancata presentazione. In tal caso, il servizio è generalmente non rimborsabile. Se sei in ritardo o non puoi raggiungere la reception, contatta subito Via Blue usando i recapiti nella conferma. Qualsiasi diverso accordo di attesa è valido solo se confermato da Via Blue."],
      ["3. Cancellazione da parte del cliente", "Puoi cancellare gratuitamente fino a 24 ore prima dell’orario di prelievo confermato. Le cancellazioni effettuate meno di 24 ore prima del prelievo sono generalmente non rimborsabili, salvo eccezione approvata da Via Blue o diversa previsione delle norme obbligatorie a tutela dei consumatori. Invia la richiesta direttamente a Via Blue e attendi una conferma scritta."],
      ["4. Modifiche e mancata presentazione", "Le modifiche alla data, all’orario di prelievo, al numero di ospiti o al servizio dipendono dalla disponibilità e devono essere confermate da Via Blue. Se un ospite non si presenta al punto concordato entro i 10 minuti di attesa e non ha contattato Via Blue, la prenotazione può essere segnata come mancata presentazione e generalmente non è rimborsabile."],
      ["5. Cancellazione da parte di Via Blue, meteo e sicurezza", "Alcune attività dipendono dal meteo, dalle condizioni del mare, dalle decisioni dell’operatore o da requisiti di sicurezza. Via Blue o l’operatore può rinviare, modificare o cancellare un servizio quando le condizioni lo rendono non sicuro o non disponibile. Se Via Blue cancella e non accetti una valida alternativa, riceverai un rimborso completo per il servizio cancellato."],
      ["6. Itinerario e fornitori terzi", "Orari, percorsi, ordine delle attività e orari di rientro stimati possono cambiare a causa del traffico, del meteo, di esigenze operative o di condizioni locali. Si applicano anche le istruzioni di sicurezza e le regole dei fornitori terzi. Gli extra opzionali sono inclusi solo se indicati chiaramente nella prenotazione."],
      ["7. Responsabilità degli ospiti e sicurezza", "Gli ospiti devono seguire le istruzioni di guide, autisti, capitani e personale, portare i documenti richiesti e comunicare eventuali esigenze prima dell’attività. Via Blue può rifiutare la partecipazione quando la condotta o le condizioni di un ospite creano un rischio per la sicurezza, nel rispetto della legge applicabile."],
      ["8. Effetti personali", "Abbi cura dei tuoi effetti personali durante trasferimenti e attività. Via Blue non può garantire il recupero degli oggetti dimenticati; contattaci tempestivamente se manca qualcosa."],
      ["9. Contatti e diritti applicabili", "Per cancellazioni, ritardi, domande sul prelievo o modifiche, utilizza i recapiti nella conferma o contatta Via Blue tramite il sito. Queste condizioni non limitano i diritti inderogabili previsti dalle leggi applicabili a tutela dei consumatori."],
    ],
    back: "Torna alle escursioni", note: "Ultimo aggiornamento: 6 dicembre 2026"
  },
  pl: {
    title: "Warunki rezerwacji", intro: "Przeczytaj uważnie poniższe warunki przed potwierdzeniem rezerwacji w Via Blue.",
    sections: [
      ["1. Zgłoszenie rezerwacji i potwierdzenie", "Wysłanie zgłoszenia rezerwacji nie gwarantuje dostępności usługi. Rezerwacja zostaje potwierdzona dopiero po otrzymaniu potwierdzenia od Via Blue. Podaj prawidłowe dane kontaktowe, nazwę hotelu, numer pokoju i wybraną datę. Sprawdź potwierdzenie, aby poznać ostateczną godzinę odbioru i miejsce zbiórki."],
      ["2. Odbiór i czas oczekiwania", "Bądź gotowy przy recepcji hotelu o potwierdzonej godzinie odbioru. Pojazd będzie czekać maksymalnie 10 minut od tej godziny. Jeśli nie dotrzesz do recepcji w ciągu tych 10 minut, kierowca może odjechać, a rezerwacja może zostać uznana za niepojawienie się. W takim przypadku usługa zasadniczo nie podlega zwrotowi. Jeśli się spóźniasz lub nie możesz dotrzeć do recepcji, natychmiast skontaktuj się z Via Blue, korzystając z danych kontaktowych w potwierdzeniu rezerwacji. Inne ustalenia dotyczące oczekiwania obowiązują wyłącznie po potwierdzeniu przez Via Blue."],
      ["3. Anulowanie przez klienta", "Możesz bezpłatnie anulować rezerwację do 24 godzin przed potwierdzoną godziną odbioru. Anulowanie na mniej niż 24 godziny przed odbiorem zasadniczo nie podlega zwrotowi, chyba że Via Blue zatwierdzi wyjątek lub bezwzględnie obowiązujące przepisy prawa konsumenckiego stanowią inaczej. Wyślij prośbę o anulowanie bezpośrednio do Via Blue i poczekaj na pisemne potwierdzenie."],
      ["4. Zmiany i niepojawienie się", "Zmiany daty, godziny odbioru, liczby gości lub rodzaju usługi zależą od dostępności i muszą zostać potwierdzone przez Via Blue. Jeśli gość nie pojawi się w uzgodnionym miejscu odbioru w ciągu 10-minutowego czasu oczekiwania i nie skontaktuje się z Via Blue, rezerwacja może zostać oznaczona jako niepojawienie się i zasadniczo nie podlega zwrotowi."],
      ["5. Anulowanie przez Via Blue, pogoda i bezpieczeństwo", "Niektóre atrakcje zależą od pogody, warunków na morzu, decyzji operatora lub wymogów bezpieczeństwa. Via Blue lub operator atrakcji może przełożyć, zmienić albo anulować usługę, jeśli warunki sprawiają, że jest ona niebezpieczna lub niedostępna. Jeśli Via Blue anuluje usługę, a Ty nie zaakceptujesz odpowiedniego alternatywnego terminu lub usługi, otrzymasz pełny zwrot za anulowaną usługę. Via Blue poinformuje Cię o zwrocie lub alternatywie."],
      ["6. Plan wycieczki i usługi podmiotów trzecich", "Godziny, trasy, kolejność atrakcji i przewidywane godziny powrotu mogą ulec zmianie z powodu ruchu drogowego, pogody, wymogów operacyjnych lub warunków lokalnych. W przypadku atrakcji obsługiwanych przez zewnętrznych dostawców obowiązują również ich instrukcje bezpieczeństwa i zasady działania. Dodatkowe opcje nie są wliczone w cenę, chyba że zostały wyraźnie wymienione w rezerwacji."],
      ["7. Obowiązki gości i bezpieczeństwo", "Goście muszą stosować się do poleceń przewodników, kierowców, kapitanów i personelu atrakcji, mieć przy sobie wymagane dokumenty oraz zgłosić istotne wymagania przed rozpoczęciem atrakcji. Via Blue może odmówić udziału, jeśli zachowanie lub stan gościa stwarza zagrożenie dla bezpieczeństwa, z uwzględnieniem obowiązujących przepisów i okoliczności."],
      ["8. Rzeczy osobiste", "Dbaj o swoje rzeczy osobiste podczas transferów i atrakcji. Via Blue nie może zagwarantować odzyskania przedmiotów pozostawionych w pojeździe lub miejscu atrakcji. Jeśli czegoś brakuje, skontaktuj się z nami jak najszybciej."],
      ["9. Kontakt i obowiązujące prawa", "W sprawie anulowania, opóźnień, odbioru lub zmian rezerwacji skorzystaj z danych kontaktowych podanych w potwierdzeniu albo skontaktuj się z Via Blue przez stronę internetową. Niniejsze warunki nie ograniczają żadnych bezwzględnie obowiązujących praw przysługujących Ci na mocy przepisów o ochronie konsumentów."],
    ],
    back: "Wróć do wycieczek", note: "Ostatnia aktualizacja: 6 grudnia 2026 r."
  },
} as const;

export default async function BookingTermsPage() {
  const seo = await getLocalizedSeo("/booking-terms");
  const t = content[seo.locale as keyof typeof content] || content.en;
  const localizedHref = (path: string) => seo.locale === "en" ? path : `/${seo.locale}${path === "/" ? "" : path}`;
  return (
    <main className="min-h-screen bg-slate-50 px-4 py-12 sm:px-6 lg:py-16">
      <div className="mx-auto max-w-4xl">
        <div className="overflow-hidden rounded-[30px] bg-[#071a36] px-7 py-10 text-white shadow-[0_24px_70px_rgba(7,26,54,0.16)] sm:px-10 sm:py-14">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-teal-300">Via Blue</p>
          <h1 className="mt-4 text-3xl font-black tracking-tight sm:text-5xl">{t.title}</h1>
          <p className="mt-5 max-w-2xl text-base leading-7 text-blue-100/80">{t.intro}</p>
        </div>
        <div className="mt-8 space-y-5">
          {t.sections.map(([heading, body]) => (
            <section key={heading} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
              <h2 className="text-lg font-extrabold text-[#071a36]">{heading}</h2>
              <p className="mt-3 text-sm leading-7 text-slate-600 sm:text-base">{body}</p>
            </section>
          ))}
        </div>
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <Link href={localizedHref("/tours")} className="rounded-xl bg-[#071a36] px-5 py-3 text-sm font-bold text-white transition hover:bg-blue-900">{t.back}</Link>
          <p className="text-xs text-slate-500">{t.note}</p>
        </div>
      </div>
    </main>
  );
}
