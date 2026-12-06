export const page = {
  path: "/risorse", title: "Guide e risorse sulla tesoreria – CashKing",
  description: "Guide pratiche su cassa, IVA, incassi e scadenziario per PMI.",
  heading: "Guide e risorse per tenere d’occhio la cassa.",
} as const;
export const resourceCopy = {
  downloads: "Da scaricare", guides: "Guide", blog: "Dal blog", all: "Tutti gli articoli",
  blogUrl: "https://cashking.biz/blog",
};
export const guides = [
  { title: "Gestione della tesoreria per PMI", text: "Cos’è la tesoreria e perché il saldo non basta.", url: "https://cashking.biz/gestione-tesoreria-pmi" },
  { title: "IVA e tesoreria", text: "Perché l’IVA si paga prima di incassare.", url: "https://cashking.biz/tesoreria-iva" },
  { title: "Incassi e clienti", text: "Quanto ti costano i clienti che pagano tardi.", url: "https://cashking.biz/incassi-e-clienti" },
  { title: "Crisi di cassa", text: "I segnali da guardare prima che sia tardi.", url: "https://cashking.biz/crisi-di-cassa" },
  { title: "Strumenti di tesoreria", text: "Excel, ERP o software dedicato.", url: "https://cashking.biz/strumenti-tesoreria" },
];

// Indice pubblico cashking.biz/blog, ordinato per data di pubblicazione il 06/12/2026.
export const articles = [
  { title: "Il debito verso lo Stato come leva finanziaria occulta", date: "2026-03-28", slug: "debito-stato-leva-finanziaria-occulta" },
  { title: "Debito fiscale vs debito bancario: il confronto che nessuno fa", date: "2026-03-21", slug: "debito-fiscale-vs-bancario-confronto" },
  { title: "Perché le banche non possono reggere il credito che le PMI prendono dallo Stato", date: "2026-03-14", slug: "banche-non-reggono-credito-pmi" },
  { title: "Lo Stato come Venture Capitalist delle PMI", date: "2026-03-07", slug: "stato-venture-capitalist-pmi" },
  { title: "Acid Test di cassa", date: "2026-02-28", slug: "acid-test-cassa-crisi-liquidita" },
  { title: "Sconto e termini di pagamento", date: "2026-02-14", slug: "sconto-termini-pagamento-insieme" },
];
