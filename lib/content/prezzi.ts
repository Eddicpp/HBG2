import { addOns, plans } from "@/components/landing/offer";
import { SHOW_PLACEHOLDERS } from "../config";
import { offerCopy, pricingCopy } from "./offer";
import { priceGroup } from "./faq";
import { siteCopy } from "./site";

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
export const pricesFaq = { title: "FAQ sui prezzi", groups: [priceGroup] };

// Spostata qui da /funzioni: le differenze fra i piani stanno in un solo posto.
export const planTable = { id: "piani", title: "Cosa include ogni piano", column: "Funzione" };
const yes = "Sì", no = "No";
const accountant = { unavailable: no, addon: "Add-on", included: "Incluso" };
const unspecified = SHOW_PLACEHOLDERS ? siteCopy.pending : "Non indicato";
export const featureMatrix = [
  { label: "Movimenti al mese", cells: plans.map((p) => pricingCopy.movements(p.monthlyMovements)) },
  { label: "Conti", cells: plans.map((p) => pricingCopy.accounts(p.accounts)) },
  { label: "Utenti", cells: plans.map((p) => pricingCopy.users(p.users)) },
  ...offerCopy.commonFeatures.map((label) => ({ label, cells: plans.map((p) => p.features.includes(label) ? yes : no) })),
  { label: "Alert automatici", cells: plans.map((p) => p.automaticAlerts === null ? unspecified : p.automaticAlerts ? yes : no) },
  { label: "Export per la contabilità", cells: plans.map((p) => p.accountingExport ? yes : no) },
  { label: "F24 Facile e Promemoria", cells: plans.map((p) => p.addOnsAvailable ? "Add-on" : no) },
  { label: offerCopy.accountant, cells: plans.map((p) => accountant[p.accountantAccess]) },
  { label: "Call di onboarding", cells: plans.map((p) => p.onboarding) },
  { label: "Supporto", cells: plans.map((p) => p.support ?? unspecified) },
];
