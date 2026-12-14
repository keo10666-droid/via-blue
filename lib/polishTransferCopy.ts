const locations: Record<string, string> = {
  "Hurghada International Airport": "Międzynarodowe lotnisko w Hurghadzie",
  "Hurghada Airport": "Lotnisko w Hurghadzie",
  "Hurghada City": "Centrum Hurghady",
  "Hurghada": "Hurghada",
  "Sahl Hasheesh": "Sahl Hasheesh",
  "Makadi Bay": "Zatoka Makadi",
  "El Gouna": "El Gouna",
  "Soma Bay": "Soma Bay",
  "Safaga": "Safaga",
};
const vehicles: Record<string, string> = {
  "Sedan": "Sedan",
  "X-Pander": "Minivan X-Pander",
  "Van": "Minivan",
  "Luxury": "Samochód premium",
  "Coster": "Minibus Coster",
};
export function polishTransferLocation(value: string): string {
  return locations[value] ?? value;
}
export function polishTransferVehicle(value: string): string {
  return vehicles[value] ?? value;
}
const destinationCase: Record<string, string> = {
  "Hurghada City": "centrum Hurghady",
  "Sahl Hasheesh": "Sahl Hasheesh",
  "Makadi Bay": "Zatoki Makadi",
  "El Gouna": "El Gouny",
  "Soma Bay": "Soma Bay",
  "Safaga": "Safagi",
};
export function polishTransferRouteTitle(from: string, to: string): string {
  const origin = from.includes("Airport") ? "lotniska w Hurghadzie" : polishTransferLocation(from);
  return `Prywatny transfer z ${origin} do ${destinationCase[to] ?? polishTransferLocation(to)}`;
}
export function polishTransferDescription(from: string, to: string): string {
  return `${polishTransferRouteTitle(from, to)} z Via Blue. Podróżuj wygodnie klimatyzowanym pojazdem z profesjonalnym kierowcą. Cena jest ustalona z góry, a transfer odbywa się bezpośrednio do wybranego miejsca docelowego.`;
}
