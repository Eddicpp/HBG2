import { SHOW_PLACEHOLDERS } from "../config";

export const page = {
  path: "/sicurezza", title: "Sicurezza e dati – CashKing",
  description: "Cosa CashKing può e non può fare sui tuoi conti, chi vede i dati, GDPR e DPA, accesso del commercialista in sola lettura.",
  heading: "I tuoi dati, chi li vede e cosa ne facciamo.",
} as const;

export const capabilities = {
  title: "Cosa CashKing può e non può fare",
  columns: [
    { title: "Può", items: ["Leggere i movimenti e le fatture che importi.", "Abbinarli tra loro.", "Mostrarti la previsione di cassa.", "Esportare i tuoi dati."] },
    { title: "Non può", items: ["Usare i tuoi dati per scopi diversi dal servizio.", "Vedere la tua password: le credenziali sono cifrate.", ...(SHOW_PLACEHOLDERS ? ["Fare pagamenti o bonifici dal tuo conto: [DA CONFERMARE CON CASHKING]."] : [])] },
  ],
};
export const securityCopy = {
  eyebrow: "SICUREZZA E DATI", title: "Chi può vedere i tuoi dati?", intro: "Lo studio può consultare i dati senza modificare i movimenti.",
  contact: "Contatto privacy",
};
export const securityItems = [
  { title: "GDPR e DPA", confirmed: "Il DPA, l’accordo sul trattamento dei dati, è disponibile.", pending: "Dettagli sul trattamento ai sensi del GDPR: [DA CONFERMARE]." },
  { title: "Chi vede cosa", confirmed: "Lo studio consulta i dati in sola lettura e non può modificarli.", pending: "Permessi del team aziendale: [DA CONFERMARE]." },
  { title: "Collegamento bancario", confirmed: null, pending: "[DA CONFERMARE: PSD2 / provider]" },
  { title: "Hosting", confirmed: null, pending: "[DA CONFERMARE]" },
];
export const sections = [
  { title: "Riservatezza", text: "L’accordo di riservatezza (NDA) vincola CashKing a non usare i dati del cliente per altri scopi." },
  { title: "Se smetti", text: "Puoi esportare i dati mentre sei abbonato e per 60 giorni dopo la cessazione del servizio. Poi vengono cancellati." },
];
