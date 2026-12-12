"use client";

import Image from "next/image";
import { useState, useSyncExternalStore } from "react";

export type ExplainerVideo = {
  label: string;
  src: { webm: string; mp4: string; mobileMp4: string };
  poster: { desktop: string; mobile: string };
  /** Traccia sottotitoli: se c'è viene aggiunta al video ma mai attivata da sola. */
  captions?: string;
};

const directory = "/video";
const poster = `${directory}/poster-mobile.jpg`;
/** Il video della fattura OCR: è quello che si vede se non si passa nessun `video`. */
const ocrVideo: ExplainerVideo = {
  label: "Video: come CashKing usa un assistente AI esterno solo sulle fatture dubbie",
  src: { webm: `${directory}/cashking-api-explainer.webm`, mp4: `${directory}/cashking-api-explainer.mp4`, mobileMp4: `${directory}/cashking-api-explainer-mobile.mp4` },
  poster: { desktop: poster, mobile: poster },
  captions: `${directory}/cashking-api-explainer.it.vtt`,
};
const mobileQuery = "(width < 768px)";
const motionQuery = "(prefers-reduced-motion: reduce)";

function subscribe(onChange: () => void) {
  const queries = [window.matchMedia(mobileQuery), window.matchMedia(motionQuery)];
  queries.forEach((query) => query.addEventListener("change", onChange));
  return () => queries.forEach((query) => query.removeEventListener("change", onChange));
}

function getSnapshot() {
  const mobile = window.matchMedia(mobileQuery).matches;
  const reduced = window.matchMedia(motionQuery).matches;
  return mobile ? (reduced ? "mobile-reduced" : "mobile") : (reduced ? "desktop-reduced" : "desktop");
}

/** Con due poster diversi, `<picture>` porta già dal server quello giusto per lo schermo, senza lampi all'idratazione. */
function Poster({ video }: { video: ExplainerVideo }) {
  const { desktop, mobile } = video.poster;
  const image = <Image src={desktop} alt={video.label} fill unoptimized />;
  return desktop === mobile ? image : <picture><source media={mobileQuery} srcSet={mobile} />{image}</picture>;
}

export default function CashKingExplainer({ video = ocrVideo, className = "invoice-scene" }: { video?: ExplainerVideo; className?: string }) {
  const mode = useSyncExternalStore(subscribe, getSnapshot, () => null);
  const [manualPlay, setManualPlay] = useState(false);
  const mobile = mode?.startsWith("mobile");
  const reduced = mode?.endsWith("-reduced");

  return (
    <div className={className ? `${className} explainer-frame` : "explainer-frame"}>
      {mode === null || (reduced && !manualPlay) ? (
        <>
          <Poster video={video} />
          {reduced && <button className="button button-primary explainer-play" type="button" onClick={() => setManualPlay(true)}>Guarda il video</button>}
        </>
      ) : (
        <video key={mode} autoPlay muted loop playsInline preload="metadata" poster={mobile ? video.poster.mobile : video.poster.desktop} controls aria-label={video.label}>
          {!mobile && <source src={video.src.webm} type="video/webm" />}
          <source src={mobile ? video.src.mobileMp4 : video.src.mp4} type="video/mp4" />
          {video.captions && <track kind="captions" src={video.captions} srcLang="it" label="Italiano" />}
        </video>
      )}
    </div>
  );
}
