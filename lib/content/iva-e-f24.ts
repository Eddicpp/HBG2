import { addOns } from "@/components/landing/offer";
import { SHOW_PLACEHOLDERS } from "../config";

export const page = {
  path: "/funzioni/iva-e-f24", title: "IVA e F24 nella previsione di cassa – CashKing",
  description: "IVA e ritenute si versano il 16. Vedi prima quanto pesano sulla cassa, insieme agli incassi e ai pagamenti previsti.",
  heading: "Il 16 del mese non deve essere una sorpresa.",
} as const;
export const sections = [
  { title: "Perché l’IVA pesa", text: "Fatturi oggi e incassi tra 30, 60 o 90 giorni. L’IVA mensile e le ritenute si versano di norma entro il 16 del mese successivo. Se è sabato o festivo, il termine passa al primo giorno lavorativo." },
  { title: "Cosa vedi in CashKing", text: "Fatture emesse, incassi previsti, IVA maturata e scadenze fiscali nella stessa previsione." },
  { title: "Add-on F24 Facile", text: `Gestisci e tracci le deleghe F24 dal piano PMI: ${addOns.f24.monthlyPrice.toLocaleString("it-IT")} €/mese + IVA.` },
  { title: "Cosa CashKing non fa", text: "Non calcola le imposte al posto del commercialista." + (SHOW_PLACEHOLDERS ? " Invio dei pagamenti con F24 Facile: [DA CONFERMARE CON CASHKING]." : "") },
];
