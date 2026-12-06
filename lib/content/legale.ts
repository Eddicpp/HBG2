import { company } from "../company";
import { SHOW_PLACEHOLDERS } from "../config";
import type { SitePath } from "../site";

export const officialLegalUrls = {
  "/privacy": "https://cashking.biz/privacy",
  "/termini": "https://cashking.biz/termini",
  "/dpa": "https://cashking.biz/dpa",
  "/nda": "https://cashking.biz/nda",
} as const;

export type LegalDocument = {
  path: SitePath;
  title: string;
  heading: string;
  description: string;
  points: readonly string[];
  updated: string | null;
  source: string | null;
  alternative?: { href: string; label: string };
};

export const legalCopy = {
  summary: "In breve", updated: "Ultimo aggiornamento", dateUnavailable: "Data di revisione non disponibile",
  fullText: "Leggi il testo integrale",
};

export const privacy = {
  path: "/privacy", heading: "Informativa privacy", title: "Informativa privacy – CashKing",
  description: "Chi tratta i tuoi dati personali, per quali finalità e come esercitare i tuoi diritti.",
  points: [
    `Titolare: ${company.legalName} per i dati personali degli utenti registrati.`,
    "Dati trattati: dati tecnici e di navigazione, di registrazione e di utilizzo del servizio. Per i dati personali di terzi che inserisci, CashKing opera per conto della tua azienda.",
    "Finalità: erogare il servizio, fornire assistenza, garantire la sicurezza e adempiere agli obblighi di legge.",
    "Diritti: puoi chiedere, tra l’altro, l’accesso, la rettifica e la cancellazione dei tuoi dati personali.",
    `Contatto privacy: ${company.privacyEmail}.`,
  ],
  updated: "Gennaio 2026", source: officialLegalUrls["/privacy"],
} satisfies LegalDocument;

export const termini = {
  path: "/termini", heading: "Termini e condizioni", title: "Termini e condizioni – CashKing",
  description: "Le condizioni della prova e dell’abbonamento, dalla scelta del piano all’esportazione dei dati.",
  points: [
    "La prova dura 30 giorni. Se non scegli un piano, l’accesso viene sospeso.",
    "Se continui, scegli il piano e paghi su base mensile o annuale.",
    "L’abbonamento si rinnova alla fine del periodo scelto salvo disdetta. Puoi disdire senza penali: la disdetta vale dalla fine del periodo già pagato, senza rimborso.",
    "Puoi esportare i dati durante l’abbonamento e per 60 giorni dopo la cessazione; poi vengono cancellati.",
    `Foro competente: ${company.jurisdiction}.`,
  ],
  updated: "Gennaio 2026", source: officialLegalUrls["/termini"],
} satisfies LegalDocument;

export const dpa = {
  path: "/dpa", heading: "Accordo sul trattamento dei dati (DPA)", title: "Accordo sul trattamento dei dati (DPA) – CashKing",
  description: "Il ruolo di CashKing nel trattamento dei dati personali per conto dell’azienda cliente.",
  points: [
    "L’accordo disciplina il trattamento ai sensi dell’art. 28 GDPR: l’azienda cliente è titolare e CashKing opera come responsabile secondo le sue istruzioni.",
    "L’elenco dei sub-responsabili del trattamento è disponibile su richiesta.",
  ],
  updated: null, source: officialLegalUrls["/dpa"],
} satisfies LegalDocument;

export const nda = {
  path: "/nda", heading: "Accordo di riservatezza (NDA)", title: "Accordo di riservatezza (NDA) – CashKing",
  description: "Come CashKing tutela le informazioni riservate dell’azienda cliente.",
  points: [
    "CashKing usa le informazioni riservate del cliente solo per erogare il servizio.",
    "L’accesso è limitato al personale autorizzato e vincolato alla riservatezza.",
  ],
  updated: null, source: officialLegalUrls["/nda"],
} satisfies LegalDocument;

export const cookie = {
  path: "/cookie", heading: "Cookie", title: "Cookie – CashKing",
  description: "Le statistiche di questo sito e il riferimento ufficiale per i cookie di cashking.biz.",
  points: [
    "Per le statistiche di questo sito usiamo Vercel Web Analytics, che non usa cookie per identificare i visitatori.",
    "Per cashking.biz, il punto 10 dell’informativa privacy descrive i cookie e gli strumenti di tracciamento di quel sito.",
    ...(SHOW_PLACEHOLDERS ? ["Uso esclusivo di cookie tecnici nel deploy e URL della Cookie Policy dedicata: [DA CONFERMARE CON CASHKING]."] : []),
  ],
  updated: null, source: null,
  alternative: { href: officialLegalUrls["/privacy"], label: "Leggi l’informativa privacy, punto 10: cookie e strumenti di tracciamento" },
} satisfies LegalDocument;
