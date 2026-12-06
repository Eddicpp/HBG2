import { homeCopy } from "./home";

export const page = {
  path: "/per-chi-e", title: "Per chi è CashKing (e per chi non è)",
  description: "CashKing è per micro e piccole imprese che gestiscono la cassa su Excel. Non è un ERP. Scopri se fa al caso tuo.",
  heading: "Per chi è CashKing, e per chi non è.",
} as const;
export const fits = [
  { title: "È adatto se", items: ["Sei una micro o piccola impresa.", "Gestisci la cassa con Excel.", "Vuoi sapere come va la cassa nelle prossime settimane.", "Cerchi uno strumento semplice.", "Preferisci essere guidato all’inizio."] },
  { title: "Non è adatto se", items: ["Cerchi un ERP con contabilità e magazzino.", "Vuoi una pianificazione finanziaria a lungo termine.", "Non vuoi dedicare 45 minuti all’onboarding.", "Hai già un software di tesoreria enterprise."] },
];
export const profile = { title: "Vendi ad altre imprese e incassi a 60 o 90 giorni?", text: "È il caso tipico. Imprese B2B con 10–49 addetti, incassi dilazionati, più conti, IVA periodica, senza CFO." };
export const audienceCopy = {
  label: "PER CHI È", heading: "La stessa cassa, tre punti di vista.", description: "Per chi guida una PMI B2B, tiene i conti o segue l’azienda dallo studio.",
  picker: "Scegli il tuo ruolo", fullHeading: "Tre ruoli", studioLink: "Sei uno studio? Vai alla pagina per gli studi",
};
export const roles = [
  { id: "titolare", label: "Titolare", title: "Sai prima quando può mancare cassa.", objection: "«Ho già Excel e il commercialista.»", response: "Il commercialista ti aiuta a leggere il passato. CashKing Tesoreria per PMI ti mostra il futuro della cassa. E puoi partire dal tuo Excel.", cta: "trial" },
  { id: "amministrazione", label: "Amministrazione", title: "Meno inserimenti a mano, più tempo per controllare.", objection: "«Non voglio inserire i dati due volte.»", response: homeCopy.administration, cta: "demo" },
  { id: "commercialista", label: "Commercialista", title: "Clienti più ordinati, meno file da rincorrere.", objection: "«Un altro strumento da imparare.»", response: "Consulti scadenze e movimenti in sola lettura, senza doverli aggiornare. Se preferisci lavorare con i tuoi strumenti, puoi usare il CSV.", cta: "demo" },
] as const;
