import { addOns, plans } from "@/components/landing/offer";
import { priceQuestions } from "./faq";

export const page = {
  path: "/prezzi", title: "Prezzi – CashKing Tesoreria per PMI",
  description: "Micro 59 €, PMI 89 €, PMI Plus 129 € al mese + IVA. Primo mese gratis, onboarding incluso, paghi mese per mese, −15% con l’annuale.",
  heading: "Tre piani. Il primo mese è gratis.",
} as const;
export const detailedPlans = plans.map((p) => ({
  ...p,
  highlights: [p.features[0], p.features[2], p.features[4], p.accountingExport ? "Export per la contabilità" : "Alert automatici", p.onboarding],
}));
export const extras = {
  title: "Add-on", intro: "Attivabili dal piano PMI. Prezzi al mese, IVA esclusa.",
  headers: ["Add-on", "Prezzo al mese", "Cosa fa"],
  rows: [
    { ...addOns.f24, description: "Gestione e tracciamento delle deleghe F24." },
    { ...addOns.reminders, description: "Solleciti automatici ai clienti in ritardo." },
    { ...addOns.accountant, description: "Lo studio vede la tesoreria in sola lettura. Incluso in PMI Plus." },
  ],
};
export const enterprise = { id: "perche-costa-meno", title: "Perché costa meno dei software “enterprise”", text: "Primo mese gratis. Onboarding incluso in tutti i piani. Paghi mese per mese e disdici quando vuoi. Prima capisci. Poi decidi." };
export const pricesFaq = { title: "FAQ sui prezzi", groups: [{ questions: priceQuestions }] };
