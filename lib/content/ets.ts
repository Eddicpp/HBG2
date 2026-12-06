import { SHOW_PLACEHOLDERS } from "../config";

export const page = {
  path: "/ets", title: "CashKing per gli Enti del Terzo settore",
  description: "Per gli ETS con lavoratori: stipendi da pagare anche quando i contributi pubblici arrivano tardi. Previsione di cassa e dati per cassa ordinati.",
  heading: "Stipendi puntuali anche quando i contributi arrivano in ritardo.",
} as const;
export const sections = [
  { title: "Il problema", text: "Gli ETS con dipendenti pagano gli stipendi ogni mese, mentre contributi e rimborsi pubblici possono arrivare in ritardo." },
  { title: "Cosa vedi", text: "Quando è atteso ogni contributo e se la cassa basta per gli stipendi delle prossime settimane." },
  { title: "Rendiconto per cassa (modello D)", text: "Gli ETS che rientrano nelle condizioni previste dall’art. 13 del Codice del Terzo settore possono redigere il rendiconto per cassa (D.Lgs. 117/2017; DM 5/3/2020). CashKing tiene ordinati incassi e pagamenti; il rendiconto lo prepara il commercialista." + (SHOW_PLACEHOLDERS ? " Soglia di entrate ed export per categorie compatibili con il modello D: [DA CONFERMARE]." : "") },
];
export const etsPlan = {
  title: "Condizioni per gli ETS",
  proposal: SHOW_PLACEHOLDERS ? "[PROPOSTA DEL GRUPPO] Piano ETS a 39 €/mese, non approvato da CashKing." : null,
  contact: "Scrivici per le condizioni dedicate agli ETS",
};
