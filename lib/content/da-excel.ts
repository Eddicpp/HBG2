export const page = {
  path: "/da-excel", title: "Da Excel a CashKing – Porta il tuo file, non ripartire da zero",
  description: "Tieni il tuo Excel: lo importi nell’onboarding di 45 minuti. Vedi IVA, ritenute e stipendi del 16 prima che arrivino.",
  heading: "Da Excel a CashKing, senza ripartire da zero.",
} as const;

export const problem = { title: "Excel non è il problema.", text: "Il problema è usarlo come tesoreria: tre file, versioni “finale-vera-2.xlsx”, numeri che non tornano." };
export const comparison = {
  title: "Cosa cambia",
  rows: [
    { excel: "Costruisci la previsione con le formule del tuo file.", cashking: "La previsione di cassa è già pronta." },
    { excel: "Aggiorni il foglio a mano.", cashking: "Aggiorni i dati importando i tuoi file." },
    { excel: "Invii una copia per email al commercialista.", cashking: "Lo studio consulta i dati in sola lettura: add-on dal piano PMI, incluso in PMI Plus." },
    { excel: "Il tempo di avvio dipende da come è fatto il file.", cashking: "Porti il tuo Excel all’onboarding guidato di 45 minuti." },
  ],
};
export const sixteenth = { title: "Il 16 del mese", text: "«Ho lavorato, ho fatturato… eppure oggi pagare l’IVA mi fa male.» IVA mensile e ritenute si versano di norma il 16. In CashKing le vedi nella previsione settimane prima." };
export const calendar = {
  path: "/scadenze-16-2027.ics",
  title: "Scarica le scadenze del 16 nel 2027",
  action: "Scarica il calendario (.ics)",
  note: "Date indicative. Verifica le tue scadenze con il commercialista.",
} as const;
export const excelHome = {
  label: "IL PASSAGGIO DA EXCEL", title: "Da Excel a CashKing Tesoreria per PMI.",
  intro: "Porta il file che usi già. Lo importi durante l’onboarding guidato, senza ripartire da un foglio vuoto.",
  note: "Modelli già pronti per IVA e stipendi",
};

export const campaignLinks = {
  newsletter: "/da-excel?utm_source=newsletter&utm_medium=email&utm_campaign=scadenze-16&utm_content=dic-2026",
  linkedin: "/da-excel?utm_source=linkedin&utm_medium=social&utm_campaign=scadenze-16&utm_content=post-16",
  studi: "/da-excel?utm_source=studi&utm_medium=referral&utm_campaign=scadenze-16&utm_content=kit-studio",
  associazioni: "/da-excel?utm_source=associazioni&utm_medium=referral&utm_campaign=scadenze-16&utm_content=convenzione",
} as const;
