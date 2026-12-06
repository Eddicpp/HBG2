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
  { title: "GDPR e DPA", confirmed: "CashKing tratta i dati per conto dell’azienda come responsabile ai sensi dell’art. 28 GDPR. Il DPA è pubblico e l’elenco dei sub-responsabili è disponibile su richiesta.", link: { href: "/dpa", label: "Leggi il DPA" } },
  { title: "Chi vede cosa", confirmed: "Ogni utente ha il suo accesso. I dati di ogni azienda sono separati; lo studio accede in sola lettura.", pending: "Permessi del team aziendale: [DA CONFERMARE CON CASHKING]." },
  { title: "Come proteggiamo i dati", confirmed: "I dati sono cifrati in transito. Gli accessi sono controllati e registrati. Sono previsti backup periodici e procedure di disaster recovery." },
  { title: "Dove sono i dati", confirmed: "I fornitori cloud sono nominati responsabili del trattamento. Per eventuali trasferimenti fuori dall’UE si applicano gli artt. 44–49 GDPR.", pending: "Paese e fornitore di hosting, collegamento bancario (PSD2 e provider): [DA CONFERMARE CON CASHKING]." },
];
export const sections = [
  { title: "Riservatezza", text: "L’accordo di riservatezza (NDA) vincola CashKing a non usare i dati del cliente per altri scopi." },
  { title: "Se smetti", text: "Puoi esportare i dati mentre sei abbonato e per 60 giorni dopo la cessazione del servizio. Poi vengono cancellati." },
];
