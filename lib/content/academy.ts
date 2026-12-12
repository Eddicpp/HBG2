import type { SitePath } from "../site";
import { SHOW_PLACEHOLDERS } from "../config";

const pending = "[DA CONFERMARE CON CASHKING]";

export const page = {
  path: "/academy", title: "CashKing Academy – I primi 7 giorni, passo per passo",
  description: "Un percorso di 7 giorni: un compito breve al giorno e la sua checklist, dal tuo Excel alla previsione di cassa a 8 settimane.",
  heading: "Da dove comincio? Dai primi 7 giorni, un compito alla volta.",
} as const;

/** Home: riassunto dell'Academy accanto al video. */
export const homeCopy = {
  label: "CASHKING ACADEMY", heading: "Non resti solo: i primi 7 giorni sono guidati.",
  description: "Ogni giorno un compito breve e la sua checklist, dall’import del tuo Excel alla previsione di cassa a 8 settimane.",
  text: "Per ogni passo è in arrivo una video-lezione di pochi minuti. L’Academy affianca l’assistenza di CashKing, non la sostituisce.",
};

export const video = {
  label: "Video: la CashKing Academy accompagna i primi 7 giorni, dal tuo Excel alla previsione a 8 settimane",
  src: { webm: "/video/cashking-academy.webm", mp4: "/video/cashking-academy.mp4", mobileMp4: "/video/cashking-academy-mobile.mp4" },
  poster: { desktop: "/video/poster-academy.jpg", mobile: "/video/poster-academy-mobile.jpg" },
  // I sottotitoli sono già nel video: la traccia c'è per chi la attiva dal player, ma non parte da sola.
  captions: "/video/cashking-academy.it.vtt",
} as const;

export const sections = [
  { title: "Cos’è la CashKing Academy", text: "È il percorso guidato dei tuoi primi giorni in CashKing. Ti dice da dove cominciare e cosa fare dopo, un compito alla volta, fino alla tua prima previsione di cassa a 8 settimane." },
  { title: "Come funziona", text: "Ogni giorno ha un compito breve e una checklist per capire quando hai finito. Per ogni passo è in arrivo anche una video-lezione di pochi minuti, da guardare quando ti serve." },
  { title: "Non sostituisce l’assistenza", text: "L’Academy affianca l’assistenza di CashKing, non la sostituisce. Se ti blocchi o preferisci farti guidare, puoi contare sull’onboarding guidato di 45 minuti e sul nostro supporto." },
];

export const path = {
  id: "percorso", title: "Il percorso: 7 giorni, 7 compiti",
  intro: "Un compito breve al giorno. Segui la checklist e passa al giorno dopo.",
  day: "Giorno",
};

type Day = { title: string; task: string; checklist: readonly string[]; href: SitePath; note?: string };

export const days: readonly Day[] = [
  {
    title: "Importa il tuo Excel", href: "/da-excel",
    task: "Porta in CashKing il file che usi già, senza ripartire da un foglio vuoto.",
    checklist: ["Scegli il file Excel o CSV da importare", "Importalo in CashKing", "Controlla che i dati importati siano quelli giusti"],
  },
  {
    title: "Inserisci incassi e pagamenti attesi", href: "/funzioni/scadenziario",
    task: "Registra cosa devi incassare e cosa devi pagare, con le relative scadenze.",
    checklist: ["Controlla i crediti in arrivo", "Controlla i debiti in scadenza", "Aggiungi quello che manca"],
  },
  {
    title: "Imposta la soglia di cassa", href: "/funzioni/tesoreria-previsionale",
    task: "Decidi il saldo sotto il quale non vuoi scendere: CashKing ti avvisa prima che succeda.",
    checklist: ["Scegli il saldo minimo che vuoi avere in cassa", "Impostalo come soglia"],
  },
  {
    title: "Prepara il 16", href: "/funzioni/iva-e-f24",
    task: "Metti in previsione IVA, F24 e stipendi del prossimo 16, così non arrivano di sorpresa.",
    checklist: ["Inserisci l’IVA da versare", "Inserisci le scadenze F24", "Inserisci gli stipendi"],
  },
  {
    title: "Abbina movimenti e fatture", href: "/funzioni/riconciliazione-bancaria",
    task: "Spiega ogni movimento di banca e carte collegandolo alla sua fattura o scadenza.",
    checklist: ["Abbina i movimenti alle fatture di vendita e di acquisto", "Controlla che non restino movimenti da spiegare"],
  },
  {
    title: "Invita il commercialista in sola lettura", href: "/funzioni/accesso-commercialista",
    task: "Lo studio guarda i tuoi stessi numeri, senza poter modificare nulla.",
    checklist: ["Verifica che il tuo piano preveda l’accesso del commercialista", "Invita lo studio in sola lettura"],
    note: "Se il tuo piano non lo prevede, salta questo giorno e vai al successivo.",
  },
  {
    title: "Leggi la previsione a 8 settimane", href: "/funzioni/tesoreria-previsionale",
    task: "Guarda quanta cassa avrai nelle prossime settimane, e perché.",
    checklist: ["Apri la previsione", "Individua la settimana più tirata", "Confronta la previsione con la tua soglia di cassa"],
  },
];

export const lessons = {
  id: "video-lezioni", title: "Le video-lezioni",
  intro: "Ogni passo del percorso avrà la sua video-lezione di pochi minuti. Per ora le lezioni non sono ancora disponibili: ecco l’elenco.",
  status: "In arrivo",
  pending: SHOW_PLACEHOLDERS ? [
    `Data di uscita e numero delle video-lezioni: ${pending}.`,
    `Piani che includono l’Academy: ${pending}.`,
  ] : [],
};

export const related = ["/come-funziona", "/da-excel", "/faq"] as const satisfies readonly SitePath[];
