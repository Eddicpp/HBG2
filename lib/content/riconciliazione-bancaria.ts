import { SHOW_PLACEHOLDERS } from "../config";

export const page = {
  path: "/funzioni/riconciliazione-bancaria", title: "Riconciliazione di movimenti e fatture – CashKing",
  description: "Abbina ogni movimento alla fattura quando è fresco. A fine anno il commercialista trova la prima nota già spiegata.",
  heading: "Spiega ogni movimento quando succede, non a dicembre.",
} as const;
export const sections = [
  { title: "Cosa abbini", text: "Movimenti di banca e carte con fatture di vendita e di acquisto e con le scadenze." },
  { title: "Da dove arrivano i dati", text: "Importi CSV ed Excel da banca, carte, PayPal e Stripe, con modelli riutilizzabili per ogni tipo di file." + (SHOW_PLACEHOLDERS ? " Collegamento diretto con le banche: [DA CONFERMARE CON CASHKING]." : "") },
  { id: "prima-nota", title: "Meno errori in contabilità", text: "Tu dici cosa è ogni movimento; lo studio lo registra. Dal piano PMI puoi esportare in CSV i movimenti riconciliati e stampare la prima nota." },
];
