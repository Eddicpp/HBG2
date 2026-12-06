import { SHOW_PLACEHOLDERS } from "../config";

export const page = {
  path: "/funzioni/tesoreria-previsionale", title: "Tesoreria previsionale per PMI – CashKing",
  description: "Il saldo è una foto, la previsione è il film. Incassi attesi, pagamenti, IVA e stipendi in un’unica curva di cassa.",
  heading: "Il saldo di oggi non basta. Guarda la cassa delle prossime settimane.",
} as const;
export const sections = [
  { title: "Il problema", text: "Le crisi di cassa non arrivano all’improvviso. Incassi che slittano, pagamenti che si sommano, scadenze fiscali nella stessa settimana." },
  { title: "Da dove nasce la previsione", text: "Da quattro cose che hai già: incassi attesi, pagamenti programmati, scadenze fiscali, movimenti reali." },
  { title: "Cosa vedi", text: "Saldo attuale, incassi previsti, pagamenti futuri e andamento della cassa." + (SHOW_PLACEHOLDERS ? " Viste a 7, 30, 60 e 90 giorni [DA CONFERMARE CON CASHKING: orizzonte da comunicare]." : "") },
];
export const limits = { title: "Cosa non è", text: "Non è un piano finanziario a lungo termine. Per quello serve il commercialista." };
