import { SHOW_PLACEHOLDERS } from "../config";
import { homeCopy } from "./home";

export const page = {
  path: "/come-funziona", title: "Come funziona CashKing – Onboarding di 45 minuti",
  description: "Quattro passi da Excel alla previsione di cassa. Cosa preparare, come si svolge l’onboarding di 45 minuti e cosa succede dopo.",
  heading: "Imposti la tesoreria una volta. Poi la controlli ogni giorno.",
} as const;
export const stepCopy = {
  label: "COME FUNZIONA", heading: "Dai tuoi dati alla previsione, in tre passi.", step: "PASSO ", fullHeading: "Quattro passi",
};
export const homeSteps = [
  { title: "Collega conti e fatture", text: "Riunisci i dati che usi già, senza cambiare banca." },
  { title: "Vedi entrate e uscite previste", text: homeCopy.forecastStep },
  { title: "Anticipa la settimana critica", text: "Ricevi un avviso prima che la cassa scenda sotto soglia, così hai tempo per decidere." },
];
export const steps = [
  { title: "Prepari i dati", text: "Basta l’ultimo mese, non serve lo storico." },
  { title: "Onboarding guidato", text: "Una call di 45 minuti per configurare tutto insieme." },
  { title: "Importazione", text: "CSV ed Excel con modelli riutilizzabili. Sai sempre cosa è stato importato e quando." },
  { title: "Controllo quotidiano", text: "Apri la dashboard e vedi saldo, incassi previsti, pagamenti futuri." },
];
export const onboarding = {
  title: "I 45 minuti di onboarding, passo per passo.",
  bring: "Cosa portare",
  items: ["Fatture emesse e ricevute dell’ultimo mese", "Estratto conto bancario", "Estratto della carta aziendale", "Report PayPal o Stripe, se li usi", "Il tuo file Excel di cassa"],
  agenda: "Cosa facciamo, in ordine",
  activities: ["Configuriamo il sistema.", "Impostiamo le importazioni.", "Ti mostriamo come leggere la dashboard.", "Rispondiamo alle tue domande."],
  end: "Alla fine", outcome: "Il sistema è configurato, i dati sono importati, sai dove guardare ogni giorno.",
  who: "Chi partecipa", participants: "Chi segue la cassa in azienda: titolare o amministrazione. Con PMI Plus le call incluse sono tre.",
  timing: SHOW_PLACEHOLDERS ? "Minuti per fase: [DA CONFERMARE CON CASHKING]." : null,
  guest: SHOW_PLACEHOLDERS ? "Possibilità di invitare il commercialista: [DA CONFERMARE CON CASHKING]." : null,
  trial: "Prova gratis e prenota l’onboarding",
};
export const afterTrial = { title: "Dopo la prova", text: "Dopo 30 giorni ti contattiamo per capire se CashKing fa per te. Se continui, scegli il piano e paghi da quel momento. Senza abbonamento l’accesso viene sospeso." };
