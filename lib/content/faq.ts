import { homeCopy } from "./home";

export const page = {
  path: "/faq", title: "Domande frequenti – CashKing",
  description: "Banche, SDI, prova gratuita, rinnovo, disdetta, export dei dati, utenti per piano, commercialista. Le risposte brevi.",
  intro: "Banche, SDI, prova gratuita, disdetta, commercialista, sicurezza e onboarding. Le risposte brevi.",
  heading: "Domande frequenti.",
} as const;
export type Question = { question: string; answer?: string; pending?: string; demo?: boolean };
export type FaqGroup = { title?: string; questions: readonly Question[] };
export const faqCopy = {
  label: "FAQ", heading: page.heading, description: "Le risposte per capire se fa al caso tuo.",
  demo: "Te lo mostriamo nella demo sui tuoi numeri", topics: "Le domande per argomento",
};
const banks = { question: "Quali banche si collegano?", pending: "[DA CONFERMARE: banche supportate]", demo: true };
const sdi = { question: "Funziona con lo SDI?", pending: "[DA CONFERMARE: integrazione con lo SDI]", demo: true };
const cancel = { question: "Posso disdire quando voglio?", answer: "Sì, non ci sono vincoli. Puoi provare per 30 giorni senza carta di credito." };
const studio = { question: "Il commercialista paga?", answer: homeCopy.accountantAnswer, demo: true };
const security = { question: "I miei dati sono al sicuro?", answer: "Lo studio accede in sola lettura e il DPA è disponibile.", pending: "Misure di sicurezza e dettagli sull’hosting: [DA CONFERMARE].", demo: true };
const onboarding = { question: "Quanto tempo serve per partire?", answer: "L’onboarding guidato dura 45 minuti. Durante l’incontro puoi importare il tuo file Excel." };
export const homeGroups: FaqGroup[] = [{ questions: [banks, sdi, cancel, studio, security, onboarding] }];

const cancellation = { ...cancel, answer: "Sì, senza penali. La disdetta vale dalla fine del periodo già pagato e non dà diritto a rimborsi." };
export const priceQuestions: Question[] = [
  { question: "Devo inserire la carta di credito?", answer: "No. La prova di 30 giorni non chiede la carta." },
  { question: "Il primo mese è davvero completo?", answer: "Sì. Usi CashKing con i tuoi dati reali e l’onboarding incluso." },
  { question: "Cosa succede dopo i 30 giorni?", answer: "Ti contattiamo. Se continui, scegli un piano e paghi da quel momento. Se non scegli un piano, l’accesso viene sospeso." },
  { question: "L’abbonamento si rinnova da solo?", answer: "Sì, alla fine del periodo scelto (mese o anno), salvo disdetta.", pending: "Avviso prima del rinnovo annuale: [DA CONFERMARE CON CASHKING]." },
  cancellation,
];
export const groups: FaqGroup[] = [
  { title: "Prova e prezzi", questions: [cancellation] },
  { title: "Dati e collegamenti", questions: [
    { ...banks, answer: "Oggi importi gli estratti conto in CSV o Excel, con modelli che si riusano." },
    { ...sdi, answer: "Le fatture si importano dal gestionale o da CSV." },
  ] },
  { title: "Commercialista", questions: [studio] },
  { title: "Sicurezza", questions: [{ ...security, answer: "Dati cifrati in transito, accessi controllati, dati di ogni azienda separati, backup periodici con disaster recovery e log degli accessi.", pending: "Hosting: [DA CONFERMARE CON CASHKING]." }] },
  { title: "Onboarding e assistenza", questions: [onboarding] },
];
