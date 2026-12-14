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
export function polishTransferDescription(from: string, to: string): string {
  return `Zarezerwuj prywatny transfer z ${polishTransferLocation(from)} do ${polishTransferLocation(to)} z Via Blue. Podróżuj wygodnie klimatyzowanym pojazdem z profesjonalnym kierowcą. Cena jest ustalona z góry, a transfer odbywa się bezpośrednio do wybranego miejsca docelowego.`;
}
