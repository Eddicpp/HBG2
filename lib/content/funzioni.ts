import { plans } from "@/components/landing/offer";
import { offerCopy } from "./offer";
import { homeCopy } from "./home";
import { routeLabels } from "./site";
import type { SitePath } from "../site";

export const page = {
  path: "/funzioni", title: "Funzioni – CashKing Tesoreria per PMI",
  description: "Previsione di cassa, scadenziario, riconciliazione, IVA e F24, accesso del commercialista. Cosa fa CashKing e in quale piano.",
  heading: "Vedi la cassa prima. Decidi con calma.",
  intro: "CashKing non ricostruisce il passato. Ti mostra cosa sta per succedere alla tua cassa.",
} as const;

export type Feature = {
  id: "cassa" | "scadenze" | "iva" | "movimenti" | "studio" | "csv";
  title: string; text: string; href?: string;
};

const forecast: Feature = { id: "cassa", title: routeLabels.forecast, text: homeCopy.forecastFeature };
const schedule: Feature = { id: "scadenze", title: "Scadenziario di incassi e pagamenti", text: "Vedi chi deve pagarti e quali uscite sono in programma, in un’unica vista." };
const vat: Feature = { id: "iva", title: routeLabels.vat, text: "Tieni le scadenze fiscali nella previsione, accanto a stipendi e fornitori." };
export const movements: Feature = { id: "movimenti", title: "Riconciliazione di movimenti e fatture", text: "Abbina i movimenti bancari alle fatture per capire cosa è stato saldato e cosa manca." };
const studio: Feature = { id: "studio", title: "Accesso per il commercialista", text: "Dai allo studio accesso in sola lettura, senza mandare copie del tuo file." };
const csv: Feature = { id: "csv", title: "Export CSV per lo studio", text: "Esporta i dati in CSV se il tuo commercialista preferisce elaborarli nei suoi strumenti." };

export const homeFeatures = [forecast, schedule, vat, movements, studio, csv];
export const hubFeatures = [
  { ...forecast, href: "/funzioni/tesoreria-previsionale" },
  { ...schedule, href: "/funzioni/scadenziario" },
  { ...movements, href: "/funzioni/riconciliazione-bancaria" },
  { ...vat, href: "/funzioni/iva-e-f24" },
  { ...studio, href: "/funzioni/accesso-commercialista" },
  { ...csv, title: "Export per la contabilità", text: "Dal piano PMI esporti i movimenti riconciliati in CSV e stampi la prima nota.", href: "/funzioni/riconciliazione-bancaria#prima-nota" },
] satisfies (Feature & { href: SitePath | `${SitePath}#${string}` })[];

export const featureCopy = {
  label: "FUNZIONI", heading: "Tutto quello che serve per seguire la cassa.", hubHeading: "Le funzioni",
  description: "Previsioni, scadenze e movimenti in un solo posto, senza cambiare conto.",
  previews: "Anteprime delle funzioni", preview: "Anteprima", illustration: "Anteprima illustrativa",
  limitsTitle: "Cosa CashKing non fa",
  limits: "Non fa contabilità. Non produce bilanci. Non sostituisce il commercialista. Non è un ERP e non gestisce il magazzino.",
  plansTitle: "In quale piano", column: "Funzione",
};

const yes = "Sì", no = "No";
const accountant = { unavailable: no, addon: "Add-on", included: "Incluso" };
export const featureMatrix = [
  ...offerCopy.commonFeatures.map((label) => ({ label, cells: plans.map((p) => p.features.includes(label) ? yes : no) })),
  { label: "Export per la contabilità", cells: plans.map((p) => p.accountingExport ? yes : no) },
  { label: "F24 Facile e Promemoria", cells: plans.map((p) => p.addOnsAvailable ? "Add-on" : no) },
  { label: offerCopy.accountant, cells: plans.map((p) => accountant[p.accountantAccess]) },
];

export const examples = {
  iva: { area: "IVA", columns: ["Scadenza", "Voce", "Importo"], rows: [["16 dic", "IVA", "− 3.240 €"], ["16 dic", "F24", "− 1.480 €"], ["27 dic", "Stipendi", "− 8.650 €"]] },
  movimenti: { area: "Riconciliazione", columns: ["Movimento", "Fattura", "Stato"], rows: [["Officine Demo Srl", "FT 018", "Abbinato"], ["Beta Demo Srl", "FT 021", "Abbinato"], ["Delta Demo Srl", "—", "Da abbinare"]] },
  studio: { area: "Tesoreria", columns: ["Profilo", "Area", "Permesso"], rows: [["Studio Demo", "Tesoreria", "Sola lettura"], ["Studio Demo", "Scadenziario", "Sola lettura"], ["Studio Demo", "Riconciliazione", "Sola lettura"]] },
  csv: { area: "Scadenziario", columns: ["Nome file", "Periodo", "Formato"], rows: [["movimenti.csv", "Novembre", "CSV"], ["scadenze.csv", "Dicembre", "CSV"]] },
} as const;
