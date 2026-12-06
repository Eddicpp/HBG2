import { company } from "../company";
import { homeCopy } from "./home";
import { routeLabels } from "./site";

export const page = {
  path: "/faq", title: "Domande frequenti – CashKing",
  description: "Banche, SDI, prova gratuita, rinnovo, disdetta, export dei dati, utenti per piano, commercialista. Le risposte brevi.",
  intro: "Banche, SDI, prova gratuita, disdetta, commercialista, sicurezza e onboarding. Le risposte brevi.",
  heading: "Domande frequenti.",
} as const;
type Question = { question: string; answer: string; pending?: string; demo?: boolean; link?: { href: string; label: string } };
export type FaqGroup = { title?: string; questions: readonly Question[] };
export const faqCopy = {
  label: "FAQ", heading: page.heading, description: "Le risposte per capire se fa al caso tuo.",
  demo: "Te lo mostriamo nella demo sui tuoi numeri", topics: "Le domande per argomento",
};
const banks = { question: "Quali banche si collegano?", answer: "Oggi importi gli estratti conto in CSV o Excel, con modelli che si riusano.", pending: "Collegamento automatico e banche supportate: [DA CONFERMARE CON CASHKING]." };
const sdi = { question: "Funziona con lo SDI?", answer: "Le fatture si importano dal gestionale o da CSV.", pending: "Collegamento diretto con lo SDI: [DA CONFERMARE CON CASHKING]." };
const cancel = { question: "Posso disdire quando voglio?", answer: "Sì, senza penali. La disdetta vale dalla fine del periodo già pagato e non dà diritto a rimborsi." };
const studio = { question: "Il commercialista paga?", answer: homeCopy.accountantAnswer, demo: true };
const security = { question: "I miei dati sono al sicuro?", answer: "I dati sono cifrati in transito e separati per azienda. Gli accessi sono controllati e registrati. Sono previsti backup periodici e procedure di disaster recovery.", pending: "Paese e fornitore di hosting: [DA CONFERMARE CON CASHKING]." };
const onboarding = { question: "Quanto serve per partire?", answer: "L’onboarding guidato dura 45 minuti. Dal giorno dopo vedi la cassa.", link: { href: "/come-funziona#onboarding", label: "Come funziona l’onboarding" } };
export const homeGroups: FaqGroup[] = [{ questions: [banks, sdi, cancel, studio, security, onboarding] }];

export const priceGroup: FaqGroup = { title: "Prova e prezzi", questions: [
  { question: "Devo inserire la carta di credito?", answer: "No. La prova di 30 giorni non chiede la carta." },
  { question: "Il primo mese è davvero completo?", answer: "Sì. Usi CashKing con i tuoi dati reali e l’onboarding incluso." },
  { question: "Cosa succede dopo i 30 giorni?", answer: "Ti contattiamo. Se continui, scegli un piano e paghi da quel momento. Se non scegli un piano, l’accesso viene sospeso." },
  { question: "L’abbonamento si rinnova da solo?", answer: "Sì, alla fine del periodo scelto (mese o anno), salvo disdetta.", pending: "Avviso prima del rinnovo annuale: [DA CONFERMARE CON CASHKING]." },
  cancel,
  { question: "Posso cambiare piano?", answer: "Sì, quando vuoi. Il nuovo prezzo vale dal mese dopo." },
  { question: "Conviene l’annuale?", answer: "Risparmi il 15%. Non è obbligatorio." },
  { question: "Quanti utenti ci sono in ogni piano?", answer: "Micro include 1 utente, PMI fino a 3. In PMI Plus gli utenti sono illimitati." },
  { question: "Cosa succede se supero i limiti?", answer: "Nessun blocco improvviso: ricevi un avviso e una proposta di piano." },
] };
export const groups: FaqGroup[] = [
  priceGroup,
  { title: "Dati e collegamenti", questions: [
    banks, sdi,
    { question: "Devo inserire tutto a mano?", answer: "No. Importiamo i dati che usi già e li impostiamo insieme nell’onboarding." },
    { question: "Si integra con la contabilità?", answer: "CashKing non è un gestionale contabile. Importi da Excel o CSV; dal piano PMI esporti i dati per lo studio." },
    { question: "Se disdico, posso riprendermi i dati?", answer: "Sì. Puoi esportarli mentre sei abbonato e per 60 giorni dopo la cessazione; poi vengono cancellati." },
  ] },
  { title: "Commercialista", questions: [
    studio,
    { question: "Il commercialista può modificare i dati?", answer: "No, accede in sola lettura. Non deve installare nulla." },
    { question: "Uno studio può seguire più clienti con un solo account?", answer: "Sì, lo stesso account può appartenere a più aziende.", pending: "Condizioni per gli studi: [DA CONFERMARE CON CASHKING]." },
  ] },
  { title: "Sicurezza", questions: [
    security,
    { question: "C’è un DPA?", answer: "Sì, ai sensi dell’art. 28 GDPR.", link: { href: "/dpa", label: "Leggi il DPA" } },
  ] },
  { title: "Onboarding e assistenza", questions: [
    onboarding,
    { question: "Con chi parlo se ho un problema?", answer: `Scrivi a ${company.supportEmail}.`, link: { href: "/contatti", label: routeLabels.contacts }, pending: "Telefono e orari di assistenza: [DA CONFERMARE CON CASHKING]." },
    { question: "CashKing sostituisce il commercialista?", answer: "No. Non fa contabilità e non produce bilanci." },
  ] },
];
