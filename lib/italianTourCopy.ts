import { italianHomeText } from "@/lib/italianHomeCopy";

export type ItalianTourCopy = { name: string; description: string };

const tours: Record<string, ItalianTourCopy> = {
  "paradise-island": { name: "Paradise Island", description: "Trascorri una giornata a Paradise Island con snorkeling, tempo libero sull'isola, pranzo a buffet e bevande a bordo." },
  "orange-bay": { name: "Orange Bay Island", description: "Goditi una giornata indimenticabile a Orange Bay con snorkeling, relax in spiaggia, pranzo a buffet e bevande durante la navigazione." },
  "mahmya-island": { name: "Mahmya Island", description: "Trascorri una giornata rilassante a Mahmya Island tra spiaggia, snorkeling, pranzo a buffet e bevande." },
  "eden-island": { name: "Eden Island", description: "Scopri Eden Island con snorkeling nel Mar Rosso, spiaggia di sabbia bianca, pranzo a buffet e bevande." },
  "hula-hula": { name: "Hula Hula Beach", description: "Goditi snorkeling, nuoto, una spiaggia di sabbia e pranzo a buffet a Hula Hula Beach, sull'isola di Giftun." },
  "magawish-island": { name: "Magawish Island / Floating Island", description: "Scopri Magawish Island con snorkeling, acque turchesi, spiagge bianche e attività acquatiche." },
  "amwaj-island": { name: "Amwaj Island", description: "Una giornata sul Mar Rosso con snorkeling, acque turchesi, spiaggia, pranzo e attività acquatiche." },
  "bianca-island": { name: "Bianca Island", description: "Ammira acque turchesi, spiagge bianche, snorkeling e splendidi luoghi per le foto a Bianca Island." },
  "utopia-island": { name: "Utopia Island", description: "Scopri Utopia Island con due soste per snorkeling, barca con fondo di vetro, barriera corallina, pranzo e tempo in spiaggia." },
  "speed-boat": { name: "Escursione in motoscafo", description: "Esplora il Mar Rosso con un motoscafo privato, soste per snorkeling e orari flessibili." },
  "adventure-boat": { name: "Escursione in barca avventura", description: "Goditi una gita in barca sul Mar Rosso, con splendidi panorami e tempo per rilassarti." },
  pirates: { name: "Barca a vela Pirates", description: "Vivi una speciale esperienza in barca a vela con un'atmosfera marittima e panorami sul Mar Rosso." },
  "nefertari-cruise": { name: "Crociera Nefertari", description: "Scopri il mondo sottomarino del Mar Rosso durante una crociera speciale." },
  "elite-vip-cruise": { name: "Crociera Elite VIP", description: "Goditi una confortevole crociera VIP con tempo per rilassarti ed esplorare il Mar Rosso." },
  "elgouna-plus": { name: "Escursione El Gouna Plus", description: "Scopri El Gouna con un'escursione speciale sul Mar Rosso." },
  snorkeling: { name: "Escursione di snorkeling", description: "Scopri barriere coralline colorate e affascinanti creature marine facendo snorkeling nel Mar Rosso." },
  "dolphin-house": { name: "Dolphin House", description: "Partecipa a un'escursione in barca a Dolphin House e cerca i delfini nel loro ambiente naturale." },
  diving: { name: "Immersione subacquea", description: "Esplora il mondo sottomarino del Mar Rosso con un'esperienza adatta al tuo livello." },
  "sharm-elnaqa": { name: "Sharm El Naga", description: "Goditi acque cristalline, barriere coralline e una rilassante giornata in spiaggia a Sharm El Naga." },
  "sea-scope-semi-submarine": { name: "Semisommergibile Sea Scope", description: "Osserva barriere coralline e creature marine attraverso le finestre subacquee di un semisommergibile." },
  "paradise-semi-submarine": { name: "Semisommergibile Paradise", description: "Scopri il mondo sottomarino del Mar Rosso comodamente da un semisommergibile." },
  "panorama-semi-submarine": { name: "Semisommergibile Panorama", description: "Ammira splendide vedute sottomarine di barriere coralline e fauna marina." },
  "sindbad-submarine": { name: "Sottomarino Sindbad", description: "Esplora il mondo sottomarino del Mar Rosso con un viaggio in sottomarino." },
  "fishing-trip": { name: "Escursione di pesca", description: "Trascorri del tempo in mare e vivi un'esperienza di pesca nel Mar Rosso." },
  parasailing: { name: "Parasailing", description: "Ammira una vista spettacolare su Hurghada e sul Mar Rosso dall'alto." },
  "banana-boat": { name: "Banana boat e ciambella", description: "Divertiti con un'emozionante attività acquatica piena di adrenalina." },
  "sofa-boat": { name: "Sofa Boat / Crazy Sofa", description: "Goditi un giro divertente e adrenalinico sul Mar Rosso." },
  twister: { name: "Motoscafo Twister", description: "Vivi un'emozionante gita in motoscafo lungo la costa di Hurghada." },
  "dolphin-show": { name: "Spettacolo Dolphin World", description: "Assisti a uno spettacolo divertente con i delfini, adatto a famiglie e visitatori di tutte le età." },
  "dolphin-session": { name: "Sessione interattiva con i delfini", description: "Vivi una sessione interattiva con i delfini di 5–15 minuti presso Dolphin World a Hurghada, accompagnato da addestratori professionisti." },
  "swimming-with-dolphin": { name: "Nuotare con i delfini", description: "Vivi un incontro speciale con i delfini durante una sessione organizzata." },
  "desert-safari": { name: "Safari nel deserto al mattino", description: "Esplora il deserto intorno a Hurghada con un'emozionante avventura safari." },
  "quad-bike": { name: "Safari in quad", description: "Attraversa il paesaggio desertico in quad e vivi un'avventura partendo da Hurghada." },
  "super-safari": { name: "Super Safari", description: "Unisci avventura nel deserto, cultura e paesaggi suggestivi con un Super Safari." },
  "horse-riding": { name: "Passeggiata a cavallo", description: "Goditi una passeggiata a cavallo nei dintorni di Hurghada." },
  stargazing: { name: "Osservazione delle stelle nel deserto", description: "Ammira il tramonto e il cielo stellato nel deserto." },
  "photo-session-desert": { name: "Servizio fotografico nel deserto", description: "Conserva ricordi speciali della vacanza con un servizio fotografico nel deserto." },
  "hurghada-city-tour": { name: "Tour della città di Hurghada", description: "Scopri i luoghi più importanti e la vita locale di Hurghada." },
  "cairo-over-day": { name: "Escursione giornaliera al Cairo", description: "Scopri le attrazioni più famose del Cairo con un'escursione di un'intera giornata." },
  "luxor-over-day": { name: "Escursione giornaliera a Luxor", description: "Scopri i magnifici templi e i tesori dell'antico Egitto a Luxor." },
};

const values: Record<string, string> = {
  "Morning Desert Safari": "Safari nel deserto al mattino",
  "Quad Bike Safari": "Safari in quad",
  "City Tour": "Tour della città",
  "Cairo Overday Tour": "Escursione giornaliera al Cairo",
  "Luxor Overday Tour": "Escursione giornaliera a Luxor",
  "Boat Snorkeling Trip": "Escursione in barca con snorkeling",
  "Dolphin & Snorkeling Trip": "Escursione con delfini e snorkeling",
  "Diving Trip": "Escursione subacquea",
  "Beach & Snorkeling Trip": "Spiaggia e snorkeling",
  "Semi Submarine & Snorkeling": "Semisommergibile e snorkeling",
  "Real Submarine Experience": "Esperienza in vero sottomarino",
  "Fishing & Snorkeling Trip": "Pesca e snorkeling",
  "Banana Boat & Tube Ride": "Banana boat e ciambella",
  "Dolphin Swimming Experience": "Nuotare con i delfini",
  "Island trips": "Escursioni alle isole",
  "Snorkeling & Diving": "Snorkeling e immersioni",
  "Full Day": "Intera giornata",
  "Half Day": "Mezza giornata",
  "Approximately 6 hours": "Circa 6 ore",
  "Approximately 8–9 hours": "Circa 8–9 ore",
  "Hotel pickup": "Prelievo dall'hotel",
  "Hotel pickup and transfer": "Prelievo dall'hotel e trasferimento",
  "Open Buffet Lunch": "Pranzo a buffet",
  "Lunch on the Boat": "Pranzo a bordo",
  "Life Jacket": "Giubbotto salvagente",
  "Safety Equipment": "Attrezzatura di sicurezza",
  "Professional Tour Guide": "Guida turistica professionale",
  "Photography Services": "Servizio fotografico",
  "Not included": "Non incluso",
  "Round-Trip Transportation": "Trasporto di andata e ritorno",
};

export function italianTourCopy(slug: string, field: "name" | "description", fallback: string): string {
  return tours[slug]?.[field] ?? italianHomeText(fallback);
}

export function italianTourValue(value: string): string {
  return values[value] ?? italianHomeText(value);
}
