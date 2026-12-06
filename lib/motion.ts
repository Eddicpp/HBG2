/**
 * Regole comuni delle animazioni (libreria Motion, motion.dev).
 * Il motore è components/site/SiteMotion.tsx; le transizioni CSS in app/globals.css usano --ease-out, la stessa curva.
 */

/** Uscita morbida, senza rimbalzi: veloce all'inizio, si posa piano. */
export const EASE = [0.22, 1, 0.36, 1] as const;

/** Spostamento iniziale dei blocchi che compaiono. */
export const RISE = "translateY(16px)";

export const DURATION = { reveal: 0.7, panel: 0.3, overlay: 0.22 } as const;

/** Ritardo massimo complessivo di una cascata, qualunque sia il numero di elementi. */
export const CASCADE = { step: 0.08, total: 0.48 } as const;

/** Attributo su <html> che nasconde il grafico della home finché Motion non lo prende in carico. */
export const INTRO_ATTR = "data-motion";

/**
 * Gira nel <head> prima della prima pittura: senza, il grafico apparirebbe completo e poi ripartirebbe da zero.
 * Se dopo 3 secondi il JavaScript non è ancora partito, il grafico torna visibile così com'è.
 * Con "riduci movimento" attivo non fa nulla.
 */
export const motionBootScript = `(function(){try{if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;var d=document.documentElement;d.setAttribute("${INTRO_ATTR}","intro");window.__motionIntro=true;setTimeout(function(){if(window.__motionIntro){window.__motionIntro=false;d.removeAttribute("${INTRO_ATTR}")}},3000)}catch(e){}})()`;
