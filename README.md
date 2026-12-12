# CashKing Tesoreria per PMI

Sito Next.js per la tesoreria previsionale. Il [catalogo delle route](./lib/site.ts) alimenta menu, footer, breadcrumb e `/sitemap.xml`. Include Sicurezza, Chi siamo, Contatti, Da Excel, Studi e associazioni ed ETS. Pubblica una voce (`published: true`) solo quando la destinazione esiste. Le URL sconosciute mostrano una 404 con link di rientro.

La [raccolta FAQ](./lib/content/faq.ts) alimenta le 22 domande di `/faq`, le sei in home e il gruppo «Prova e prezzi» di `/prezzi`. Le [schede legali](./lib/content/legale.ts) riassumono i documenti ufficiali senza sostituirli. La data di revisione resta `null` per il DPA (nessuna data indicata) e per l’NDA (il testo ufficiale mostra il giorno della visita). Per i cookie il riferimento disponibile è il punto 10 della privacy di cashking.biz; non è una Cookie Policy autonoma.

Il [calendario del 16](./public/scadenze-16-2027.ics) è scaricabile da Da Excel, IVA e F24 e Risorse: 12 eventi giornalieri nel 2027, ciascuno con promemoria tre giorni prima. Le date sono indicative e vanno verificate con il commercialista. I [quattro URL della campagna](./lib/content/da-excel.ts) sono separati dalla navigazione.

I [redirect delle vecchie URL](./next.config.ts) rispondono con HTTP 301 su `cashking.biz` e `www.cashking.biz`, solo per destinazioni già pubblicate. Non reindirizzano i singoli articoli `/blog/*`. I [contenuti delle pagine](./lib/content/) comprendono una selezione statica degli ultimi sei articoli: aggiorna titoli, URL e date verificandoli sull’indice pubblico del blog.

## Avvio locale

Con Node.js 22 o successivo:

```sh
npm ci
npm run dev
```

Apri `http://localhost:3000`. Per verificare la versione di produzione, esegui `npm run build` e poi `npm start`.

Le anteprime nelle Funzioni cambiano con la voce selezionata su desktop; sugli schermi più stretti si aprono sotto la relativa descrizione con il controllo «Anteprima». Importi, date e controparti nei mockup sono fittizi.

Il logo usato nell’intestazione, nel footer, nei mockup e nell’immagine di condivisione è [`public/logo.svg`](./public/logo.svg). Se aggiorni il logo, mantieni allineata anche la favicon [`app/icon.svg`](./app/icon.svg).

Il video nella sezione «Fotografa la fattura» usa i file in [`public/video/`](./public/video/): 16:9 su desktop, 4:5 su mobile e didascalie in italiano. Il poster 4:5 viene mostrato anche su desktop senza ritagli. Con la preferenza di movimento ridotto il video parte solo dopo aver premuto «Guarda il video».

Lo stesso componente, [`CashKingExplainer`](./components/landing/CashKingExplainer.tsx), mostra il video della CashKing Academy in home: senza props usa il video della fattura, con la prop `video` (file, poster desktop e mobile, traccia sottotitoli) ne mostra un altro. I sottotitoli dell'Academy sono già nell'immagine, quindi la traccia `.vtt` è presente ma non viene mai attivata da sola. I testi dell'Academy sono in [`lib/content/academy.ts`](./lib/content/academy.ts).

Le animazioni usano [Motion](https://motion.dev) da un unico componente, [`SiteMotion`](./components/site/SiteMotion.tsx), con durate ed easing in [`lib/motion.ts`](./lib/motion.ts). Al primo caricamento il testo dell’hero resta fermo: si anima solo il grafico, mentre le sezioni sotto la piega compaiono durante lo scorrimento. Con il movimento ridotto, senza JavaScript o in stampa tutti i contenuti sono subito visibili.

## Pubblicazione su Vercel

Carica il progetto in un repository GitHub e importalo su Vercel con il preset **Next.js**. Mantieni il comando di build predefinito (`npm run build`): la route `/` è prerenderizzata. Non occorrono variabili d’ambiente.

Il file [`vercel.json`](./vercel.json) imposta il preset Next.js. In **Settings → Build and Deployment** lascia **Output Directory** senza override e verifica che **Root Directory** punti alla cartella con `package.json` e `vercel.json`. Se un deploy cerca una cartella `public` (`STATIC_BUILD_NO_OUT_DIR`), rimuovi l’eventuale override e avvia un nuovo deploy del commit che contiene `vercel.json`. Non serve creare `public` né caricare i file della build su GitHub.

### Contatti, CTA e misurazione

Imposta le variabili in **Vercel → Settings → Environment Variables** e avvia un nuovo deploy:

- `NEXT_PUBLIC_SITE_URL`: origine di canonical, Open Graph, JSON-LD e sitemap. Predefinita: `https://hbg2-psi.vercel.app`. `/robots.txt` rimanda alla sitemap.
- Le CTA demo puntano sempre al modulo interno `/contatti#demo`; la vecchia variabile `NEXT_PUBLIC_DEMO_URL` non è più usata. `NEXT_PUBLIC_TRIAL_URL` e `NEXT_PUBLIC_LOGIN_URL` accettano destinazioni HTTP(S) assolute facoltative: senza impostazioni puntano anch’esse alla demo. I link esterni ricevono `utm_source=landing` e `utm_content` con l’ID della sezione.
- `NEXT_PUBLIC_PRIVACY_URL`: destinazione HTTP(S) facoltativa per il link dei form. Senza override i form rimandano a `/privacy`; la pagina rimanda sempre al testo ufficiale di CashKing.
- `LEAD_WEBHOOK_URL`: endpoint HTTPS privato che riceve JSON via `POST`. Tienilo lato server, senza prefisso `NEXT_PUBLIC_`. Attivalo dopo aver pubblicato l’informativa e verificato chi riceve e gestisce i contatti.
- `NEXT_PUBLIC_SHOW_PLACEHOLDERS=true`: riattiva i contenuti da confermare, ad esempio in un deploy di anteprima. È spento per impostazione predefinita.

Il webhook riceve `source` (`demo` o `ocr_waitlist`), `email`, `privacyAccepted` e `submittedAt` in ISO 8601. Per `demo` riceve anche `name`, `employees` e `cashManagement`. Con un webhook configurato, la conferma appare solo dopo una risposta HTTP 2xx. Senza webhook, in locale il form scrive il lead in console per lo sviluppo; su Vercel scrive solo il tipo di richiesta senza dati personali e non conferma la presa in carico.

Abilita **Web Analytics** per il progetto Vercel e verifica che il piano supporti gli eventi personalizzati. Nel deploy, prova una CTA, una FAQ, il simulatore e un invio riuscito per ciascun modulo. Gli eventi attesi sono `cta_click`, `faq_open`, `simulator_used`, `demo_submit` e `waitlist_submit`. Gli eventi non contengono i dati inseriti nei form né i saldi del simulatore.
