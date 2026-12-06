import { SHOW_PLACEHOLDERS } from "@/lib/config";
import { addOns, plans } from "@/components/landing/offer";

export const homeCopy = {
  heroTitle: SHOW_PLACEHOLDERS
    ? "Sai quanta cassa avrai tra 8 settimane, al netto di IVA, stipendi e fornitori?"
    : "Sai quanta cassa avrai nelle prossime settimane, al netto di IVA, stipendi e fornitori?",
  forecastFeature: "Guarda alle prossime settimane e individua quando potresti scendere sotto soglia.",
  forecastStep: "CashKing Tesoreria per PMI mette in fila incassi e pagamenti per le prossime settimane.",
  administration: "Riunisci conti e fatture e parti dai dati che hai già. Verifica gli abbinamenti e leggi la previsione delle prossime settimane.",
  accountantAnswer: `Lo studio non paga. L’azienda può attivare l’accesso in sola lettura con ${plans[1].name} a ${addOns.accountant.monthlyPrice.toLocaleString("it-IT")} €/mese + IVA. È incluso in ${plans[2].name} e non è disponibile in ${plans[0].name}.`,
  finalEyebrow: "INIZIA DAI TUOI NUMERI",
  finalTitle: "Non aspettare fine mese per sapere quanta cassa avrai.",
  finalDescription: "Prova gratis per 30 giorni o guarda la previsione in una demo sui tuoi numeri.",
};
