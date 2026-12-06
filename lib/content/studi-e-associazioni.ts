import { SHOW_PLACEHOLDERS } from "../config";
import { homeCopy } from "./home";

export const page = {
  path: "/studi-e-associazioni", title: "Per studi commercialisti e associazioni di categoria – CashKing",
  description: "Vedi la cassa dei tuoi clienti in sola lettura, con un solo account. Lo studio non paga.",
  heading: "La cassa dei tuoi clienti, prima che diventi un’urgenza.",
} as const;
export const sections = [
  { title: "Il problema dello studio", text: "I documenti arrivano tardi e incompleti. I file si scambiano per email e non sempre lo studio e il cliente guardano gli stessi numeri." },
  { title: "Accesso multi-cliente in sola lettura", text: "Un solo account può appartenere a più aziende. Passi dall’una all’altra dal menu profilo. Non modifichi nulla e non devi installare niente." },
  { title: "Quanto costa allo studio", text: homeCopy.accountantAnswer + (SHOW_PLACEHOLDERS ? " [PROPOSTA DEL GRUPPO] Estendere l’accesso gratuito anche ai clienti Micro." : "") },
  ...(SHOW_PLACEHOLDERS ? [
    { title: "Un servizio in più per lo studio", text: "[PROPOSTA DEL GRUPPO] Un report di cassa mensile che lo studio può rivendere ai clienti come consulenza." },
    { title: "Associazioni e centri servizi", text: "[PROPOSTA DEL GRUPPO] Convenzioni con associazioni di categoria e centri servizi." },
  ] : []),
  { title: "Export per lo studio", text: "Dal piano PMI puoi esportare in CSV i movimenti riconciliati e stampare la prima nota." },
  { title: "Cosa CashKing non promette", text: "Non sostituisce la verifica degli adeguati assetti e non è uno strumento di allerta del Codice della crisi." },
];
export const studioDemo = "Prenota una demo per lo studio";
