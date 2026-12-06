import { homeCopy } from "./home";

export const page = {
  path: "/funzioni/accesso-commercialista", title: "Accesso del commercialista in sola lettura – CashKing",
  description: "Tu e lo studio guardate gli stessi numeri, nello stesso momento. Sola lettura, niente da installare. Incluso nel piano PMI Plus.",
  heading: "Tu e il tuo commercialista, sugli stessi numeri.",
} as const;
export const sections = [
  { title: "Cosa vede lo studio", text: "Fatture attive aperte, fatture passive in scadenza e andamento della liquidità giorno per giorno." },
  { title: "Cosa non può fare", text: "Non modifica nulla: vede solo i dati. Non deve installare niente." },
  { id: "collaborazione", title: "Perché conviene", text: "Gli errori emergono subito e i movimenti si spiegano quando sono freschi. Meno file da mandare a fine anno." },
  { title: "Quanto costa", text: `${homeCopy.accountantAnswer} Puoi attivare o disattivare l’add-on quando vuoi.` },
];
