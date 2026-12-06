import { addOns } from "@/components/landing/offer";

export const page = {
  path: "/funzioni/scadenziario", title: "Scadenziario di incassi e pagamenti – CashKing",
  description: "Separa da incassare e da pagare, vedi chi paga tardi e quando la cassa si stringe. Solleciti automatici con l’add-on Promemoria.",
  heading: "Lo scadenziario che ti aiuta a decidere, non solo a ricordare.",
} as const;
export const sections = [
  { title: "Da incassare e da pagare, separati", text: "Crediti in arrivo da una parte, debiti in scadenza dall’altra." },
  { id: "incassi", title: "Chi ti paga tardi", text: "Solo il 42% delle imprese italiane paga i fornitori alla scadenza (CRIBIS, Studio Pagamenti, giugno 2026). Con lo scadenziario vedi quali clienti stai finanziando." },
  { title: "Solleciti automatici", text: `Con l’add-on Promemoria automatici (${addOns.reminders.monthlyPrice.toLocaleString("it-IT")} €/mese + IVA, dal piano PMI) i clienti in ritardo ricevono un promemoria.` },
  { id: "strategie", title: "Quattro leve di cassa", text: "Accelerare gli incassi. Rallentare i pagamenti dove si può. Distribuire i picchi. Ridurre il costo del denaro." },
];
