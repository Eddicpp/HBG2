"use client";

import { useEffect, useLayoutEffect } from "react";
import { usePathname } from "next/navigation";
import { animate } from "motion/mini";
import { inView, stagger } from "motion";
import { CASCADE, DURATION, EASE, INTRO_ATTR, RISE } from "@/lib/motion";

declare global {
  interface Window { __motionIntro?: boolean }
}

type Keyframes = Parameters<typeof animate>[1];
type Options = Parameters<typeof animate>[2];

/**
 * Come una pagina si divide in blocchi che compaiono: si parte dai figli di ogni .shell;
 * nei contenitori di layout si scende di un livello, nelle collezioni compare ogni elemento.
 */
const WRAPPERS = ".split-section, .content-body, .contact-layout, .faq-group, div:not([class]):not([data-slot])";
const COLLECTIONS = ".page-header, .feature-cards, .price-grid, .timeline, .academy-days, .academy-lessons, .pain-list, .security-list, .fit-columns, .resource-list, .pilot-list, .text-blocks, .features-mobile, [data-slot='accordion']";
/** Testi solo per screen reader, e il grafico della home che ha una sequenza sua. */
const SKIP = "script, style, .sr-only, .hero-tag, .eyebrow:not(.page-header > *), .hero .chart-scene";

const reducedMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
/** Per le animazioni WAAPI dirette, dove Motion non serve o non va bene. */
const EASING = `cubic-bezier(${EASE.join(",")})`;
const kebab = (prop: string) => prop.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`);
const byDocumentOrder = (a: Node, b: Node) => a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1;

/** Anima e a fine corsa toglie gli stili inline: l'elemento torna a dipendere solo dal CSS. */
function run(targets: Iterable<Element>, keyframes: Keyframes, options: Options) {
  const list = [...targets];
  if (!list.length) return;
  animate(list, keyframes, options).finished.then(() => {
    for (const el of list) for (const prop in keyframes) (el as HTMLElement).style.removeProperty(kebab(prop));
  });
}

function unitsOf(container: Element): HTMLElement[] {
  return [...container.children].flatMap((child) => {
    if (!(child instanceof HTMLElement) || child.matches(SKIP)) return [];
    if (child.matches(COLLECTIONS)) return [...child.children].filter((el): el is HTMLElement => el instanceof HTMLElement && !el.matches(SKIP));
    if (child.matches(WRAPPERS)) return unitsOf(child);
    return [child];
  });
}

const collectUnits = (main: HTMLElement) => [...main.children]
  .flatMap((block) => block.matches(".shell") ? [block] : [...block.querySelectorAll(":scope > .shell")])
  .flatMap(unitsOf);

function hide(el: HTMLElement) {
  el.dataset.reveal = "";
  el.style.opacity = "0";
  el.style.transform = RISE;
}

function clear(el: HTMLElement) {
  delete el.dataset.reveal;
  el.style.removeProperty("opacity");
  el.style.removeProperty("transform");
}

/** Le barre della previsione crescono dal basso; le etichette compaiono quando sono ferme. */
function growBars(scene: Element, delay: number) {
  if (!scene.getClientRects().length) return;
  run(scene.querySelectorAll(".plot-bar"), { transform: ["scaleY(0)", "none"] }, { duration: 0.8, ease: EASE, delay: stagger(0.05, { startDelay: delay }) });
  run(scene.querySelectorAll(".plot-bar > span"), { opacity: [0, 1] }, { duration: 0.3, delay: delay + 0.8 });
}

/** Home: il pannello si posa, le settimane crescono, la soglia si traccia, poi l'avviso sulla settimana critica. */
function playHero(scene: HTMLElement) {
  delete scene.dataset.intro;
  run(scene.children, { opacity: [0, 1], transform: ["translateY(20px)", "none"] }, { duration: 0.9, ease: EASE, delay: stagger(0.15) });
  growBars(scene, 0.3);
  run(scene.querySelectorAll(".plot-threshold"), { clipPath: ["inset(0 100% 0 0)", "inset(0 0% 0 0)"] }, { duration: 0.8, ease: EASE, delay: 0.9 });
  run(scene.querySelectorAll(".dash-alert"), { opacity: [0, 1], transform: ["translateY(8px)", "none"] }, { duration: 0.6, ease: EASE, delay: 1.3 });
}

/** "Come funziona": la linea fra un passo e il successivo si traccia dopo che il passo è comparso. */
function drawConnectors(step: HTMLElement, delay: number) {
  const marker = step.querySelector(".step-marker");
  for (const [el, axis] of [[marker, "scaleX"], [step, "scaleY"]] as const) {
    if (!el) continue;
    const line = getComputedStyle(el, "::after");
    if (line.content === "none" || line.display === "none") continue;
    // Pseudo-elemento: WAAPI nativa, la stessa che usa motion/mini, con la stessa curva.
    el.animate({ transform: [`${axis}(0)`, `${axis}(1)`] }, { pseudoElement: "::after", duration: 800, delay: delay * 1000, easing: EASING, fill: "backwards" });
  }
}

/** Gli elementi entrati insieme nella finestra compaiono in cascata, in ordine di lettura. */
function reveal(items: HTMLElement[]) {
  const step = Math.min(CASCADE.step, CASCADE.total / items.length);
  items.forEach((el, i) => {
    delete el.dataset.reveal;
    el.querySelectorAll(".chart-scene").forEach((scene) => growBars(scene, i * step + 0.2));
    if (el.matches(".timeline > li")) drawConnectors(el, i * step + 0.4);
  });
  run(items, { opacity: [0, 1], transform: [RISE, "none"] }, { duration: DURATION.reveal, ease: EASE, delay: stagger(step) });
}

/** Il <main> arrivato dal server: lì si anima solo ciò che è sotto la piega, il resto è già stato letto. */
let firstMain: Element | undefined;

function setupPage(main: HTMLElement) {
  firstMain ??= main;
  const initial = main === firstMain;
  const html = document.documentElement;
  const intro = window.__motionIntro;
  window.__motionIntro = false;

  if (reducedMotion() || !("IntersectionObserver" in window)) {
    html.removeAttribute(INTRO_ATTR);
    return;
  }
  const stops: VoidFunction[] = [];

  const scene = main.querySelector<HTMLElement>(".hero .chart-scene");
  if (scene && (intro || !initial)) {
    for (const child of scene.children) (child as HTMLElement).style.opacity = "0";
    scene.dataset.intro = "";
  }
  // Gli stili inline sono già al loro posto: si può togliere l'attributo senza far lampeggiare il grafico.
  html.removeAttribute(INTRO_ATTR);
  if (scene?.dataset.intro !== undefined) stops.push(inView(scene, () => playHero(scene), { amount: 0.3 }));

  const units = collectUnits(main);
  const fold = window.innerHeight;
  const below = units.map((el) => !initial || el.dataset.reveal !== undefined || el.getBoundingClientRect().top >= fold);
  const pending = new Set(units.filter((_, i) => below[i]));
  pending.forEach(hide);

  if (pending.size) {
    let batch: HTMLElement[] = [];
    stops.push(inView([...pending], (el) => {
      if (!pending.delete(el as HTMLElement)) return;
      if (!batch.length) queueMicrotask(() => {
        const items = batch.sort(byDocumentOrder);
        batch = [];
        reveal(items);
      });
      batch.push(el as HTMLElement);
    }, { margin: "0px 0px -6% 0px" }));
  }

  // Con la tastiera non si aspetta lo scorrimento: ciò che riceve il focus è subito visibile.
  const onFocus = (event: FocusEvent) => {
    for (const el of pending) if (el.contains(event.target as Node)) { pending.delete(el); clear(el); }
  };
  main.addEventListener("focusin", onFocus);
  stops.push(() => main.removeEventListener("focusin", onFocus));
  return () => stops.forEach((stop) => stop());
}

function detailsOpened(details: HTMLElement) {
  if (details.matches(".nav-group")) {
    run(details.querySelectorAll(".nav-panel"), { opacity: [0, 1], transform: ["translateY(-6px)", "none"] }, { duration: DURATION.overlay, ease: EASE });
  } else if (details.matches(".feature-disclosure")) {
    run(details.querySelectorAll(":scope > figure"), { opacity: [0, 1], transform: ["translateY(8px)", "none"] }, { duration: DURATION.panel, ease: EASE });
    details.querySelectorAll(".chart-scene").forEach((scene) => growBars(scene, 0.1));
  }
}

function shown(el: HTMLElement) {
  if (el.matches(".mobile-links")) {
    run([el], { opacity: [0, 1], transform: ["translateY(-8px)", "none"] }, { duration: DURATION.overlay, ease: EASE });
    run(el.children, { opacity: [0, 1] }, { duration: DURATION.panel, delay: stagger(0.025, { startDelay: 0.05 }) });
  } else if (el.matches(".mobile-cta-bar")) {
    run([el], { transform: ["translateY(100%)", "none"] }, { duration: 0.45, ease: EASE });
  }
}

function tabShown(panel: HTMLElement) {
  run([panel], { opacity: [0, 1], transform: ["translateY(6px)", "none"] }, { duration: DURATION.panel, ease: EASE });
  panel.querySelectorAll(".chart-scene").forEach((scene) => growBars(scene, 0.05));
}

/** Simulatore: React scrive la larghezza; qui si anima solo il passaggio, senza riscriverla a fine corsa. */
function slideWidth(bar: HTMLElement, from: string, delay = 0) {
  const to = bar.style.width;
  if (!to || from === to) return;
  bar.getAnimations().forEach((animation) => animation.cancel());
  bar.animate({ width: [from, to] }, { duration: 600, delay, easing: EASING, fill: "backwards" });
}

/** Le barre partono da zero al primo calcolo; ai successivi scorrono dal punto in cui si trovano. */
function simulatorShown(list: HTMLElement) {
  list.querySelectorAll<HTMLElement>(".simulator-track > span").forEach((bar, i) => slideWidth(bar, "0%", i * 40));
}

function simulatorChanged(bar: HTMLElement, oldStyle: string | null) {
  const from = bar.getAnimations().length ? getComputedStyle(bar).width : oldStyle?.match(/width:\s*([^;]+)/)?.[1]?.trim();
  if (from) slideWidth(bar, from);
}

/**
 * Le interazioni (tendine, menu, schede, simulatore) si leggono dagli attributi che React e Radix già cambiano:
 * i componenti restano come sono. I MutationObserver girano prima della pittura, quindi niente lampi.
 */
function observeInteractions() {
  const observer = new MutationObserver((records) => {
    if (reducedMotion()) return;
    for (const { type, target, attributeName, oldValue, addedNodes } of records) {
      if (type === "childList") {
        addedNodes.forEach((node) => { if (node instanceof HTMLElement && node.matches(".simulator-bars")) simulatorShown(node); });
        continue;
      }
      if (!(target instanceof HTMLElement)) continue;
      if (attributeName === "open" && target.matches("details[open]")) detailsOpened(target);
      else if (attributeName === "hidden" && !target.hidden && oldValue !== null) shown(target);
      else if (attributeName === "data-state" && target.role === "tabpanel" && target.dataset.state === "active" && oldValue !== "active") tabShown(target);
      else if (attributeName === "style" && target.parentElement?.classList.contains("simulator-track")) simulatorChanged(target, oldValue);
    }
  });
  observer.observe(document.body, { subtree: true, childList: true, attributes: true, attributeOldValue: true, attributeFilter: ["open", "hidden", "data-state", "style"] });
  return () => observer.disconnect();
}

export function SiteMotion() {
  const pathname = usePathname();

  // Riparte a ogni cambio pagina: la nuova pagina è già nel DOM ma non ancora dipinta.
  useLayoutEffect(() => {
    const main = document.getElementById("contenuto");
    return main ? setupPage(main) : undefined;
  }, [pathname]);

  useEffect(observeInteractions, []);
  return null;
}
