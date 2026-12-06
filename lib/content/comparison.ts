import { addOns, plans } from "@/components/landing/offer";

export const comparisonCopy = {
  eyebrow: "CONFRONTO",
  heading: "Uno strumento per la cassa, non un nuovo conto.",
  region: "Tabella di confronto",
  caption: "Confronto tra Excel e CashKing Tesoreria per PMI",
  fullCaption: "Confronto tra Excel, piattaforme complete con conto e carte e CashKing Tesoreria per PMI",
  subject: "Cosa confrontiamo",
  excel: "Excel",
  platforms: "Piattaforme complete",
  platformDetail: "con conto e carte",
  pending: "[DA CONFERMARE]",
  license: "[DA CONFERMARE: licenza]",
  hint: "Scorri la tabella per vedere tutte le opzioni.",
};

const accountantAccess = {
  unavailable: "non disponibile",
  addon: `${addOns.accountant.monthlyPrice.toLocaleString("it-IT")} €/mese a carico dell’azienda`,
  included: "incluso",
};

export const comparisonRows = [
  { label: "Previsione già pronta", excel: "Da costruire", cashking: "Sì, per le prossime settimane", mark: "yes" },
  { label: "Cambio di banca richiesto", excel: "No", cashking: "No", mark: "no" },
  { label: "Tempo di avvio", excel: "Dipende dal file", cashking: `${plans[0].onboarding} (${plans[0].name}, ${plans[1].name}). ${plans[2].onboarding} (${plans[2].name}).` },
  { label: "Accesso del commercialista", excel: "Condivisione manuale del file", cashking: plans.map((p) => `${p.name}: ${accountantAccess[p.accountantAccess]}`).join("; "), mark: "yes" },
  { label: "Prezzo d’ingresso", excel: null, cashking: `Da ${plans[0].price} €/mese, IVA esclusa` },
];
