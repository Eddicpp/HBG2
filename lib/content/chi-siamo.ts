import { company, registeredOffice } from "../company";

export const page = {
  path: "/chi-siamo", title: "Chi siamo – CashKing",
  description: `${company.brand} è un software di tesoreria per PMI italiane di ${company.legalName}, con sede a ${company.address.city} (${company.address.district}).`,
  heading: "Chi c’è dietro CashKing.",
} as const;
export const sections = [
  { title: "Cosa facciamo", text: "Un software di tesoreria per le PMI che oggi usano Excel. Semplice, operativo, senza complicazioni." },
  { title: "Perché", text: "Molte imprese sane vanno in affanno non per mancanza di lavoro, ma perché i soldi arrivano dopo le spese. Solo il 42% delle imprese paga i fornitori alla scadenza (CRIBIS, Studio Pagamenti, giugno 2026)." },
  { title: "Cosa non facciamo", text: "Niente contabilità, niente bilanci, niente conti correnti: non devi cambiare banca." },
];
export const aboutCopy = {
  details: "Dati societari", field: "Campo", value: "Valore", people: "Le persone", write: "Scrivici",
  peoplePending: "[DA CONFERMARE CON CASHKING: nomi, ruoli e foto autorizzate].",
};
export const companyRows = [
  ["Marchio", company.brand], ["Ragione sociale", company.legalName], ["Sede legale", registeredOffice],
  ["P.IVA", company.vatNumber], ["Email assistenza", company.supportEmail], ["Email privacy", company.privacyEmail],
  ["Foro competente", company.jurisdiction], ["Telefono", company.phone], ["Orari dell’assistenza", company.supportHours],
  ["Tempi di risposta", company.responseTime], ["REA", company.rea], ["Capitale sociale", company.shareCapital],
  ["PEC", company.pec], ["Anno di fondazione", company.foundingYear],
] as const;
