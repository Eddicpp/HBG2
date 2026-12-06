import type { NextConfig } from "next";
import { siteRoutes } from "./lib/site";

const legacyPaths = {
  "/home": "/",
  "/funzionalita-tesoreria": "/funzioni",
  "/funzionalita/tesoreria-previsionale": "/funzioni/tesoreria-previsionale",
  "/funzionalita/scadenziario": "/funzioni/scadenziario",
  "/funzionalita/riconciliazione-bancaria": "/funzioni/riconciliazione-bancaria",
  "/funzionalita/gestione-f24-cassa-fiscale": "/funzioni/iva-e-f24",
  "/accesso-commercialista": "/funzioni/accesso-commercialista",
  "/commercialista-e-tesoreria": "/funzioni/accesso-commercialista#collaborazione",
  "/meno-errori": "/funzioni/riconciliazione-bancaria#prima-nota",
  "/onboarding": "/come-funziona",
  "/prenota-onboarding": "/contatti#demo",
  "/per-chi-e-cashking": "/per-chi-e",
  "/per-commercialisti": "/studi-e-associazioni",
  "/confronto": "/prezzi#perche-costa-meno",
  "/strumenti-tesoreria": "/da-excel",
  "/gestione-tesoreria-pmi": "/risorse",
  "/tesoreria-iva": "/funzioni/iva-e-f24",
  "/incassi-e-clienti": "/funzioni/scadenziario",
  "/crisi-di-cassa": "/risorse",
  "/scadenziario-strategie-cassa": "/funzioni/scadenziario#strategie",
  "/blog": "/risorse",
  "/sitemap": "/",
};

const config: NextConfig = {
  turbopack: { root: __dirname },
  redirects() {
    return Object.entries(legacyPaths)
      .filter(([, destination]) => siteRoutes.some((r) => r.published && r.path === destination.split("#")[0]))
      .map(([source, destination]) => ({
        source, destination, statusCode: 301, has: [{ type: "host", value: "(?:www\\.)?cashking\\.biz" }],
      }));
  },
};

export default config;
