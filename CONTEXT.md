# Project context

## Product intent

"Från idé till publicerad sida": en karta över AI-bolagen och deras modeller som
ett solsystem utan sol, och under den avsnitt som visar vilken AI som passar en
uppgift och tar läsaren från första idé till en sida på nätet (välj AI, kom igång, GitHub, grilla AI:n, verifiera, koll före
publicering, andra sorters AI, datorns delar, hosting, när det strular, benchmarks, skills och
MCP, lär dig mer).

## Architecture

- **Sidan byggs i webbverkstad, inte här.** Källan är
  `C:\dev\webbverkstad\runs\ai-solsystem` (riktning `a`, byggs med
  `node runs/ai-solsystem/build.mjs a`). Det här repot innehåller bara den
  byggda sidan. Ändra i webbverkstad, bygg, och driftsätt genom att kopiera
  runtime-filerna från `runs/ai-solsystem/directions/a/` hit:
  `index.html`, `app.js`, `three.js`, `favicon.svg`, `icon-32.png`,
  `apple-touch-icon.png`, `og.png`, `og.source.html`, `integritet.html`, `koll.md`,
  `fonts/*.woff2`, och ur `sections/` bara det `index.html` refererar:
  `{andra,benchmarks,datorn,github,grilla,hosting,koll,lar,prova,start,valj,verifiera,verktyg}.css` och
  `{benchmarks,datorn,grilla,koll,prova,start}.js`, samt hela `prova/`. Inga avsnittskällor (`*.html`,
  `*.src.js`), tester, förhandsvisningar eller skärmbilder.
  Kontrollera listan mot `grep -oE '(src|href)="[^"#:]+"' index.html integritet.html`
  och `url(` i CSS innan kopiering (bortse från `?v=`).
- Bygget sätter `?v=<innehållshash>` på varje lokal `.js` och `.css` i `index.html`
  (webbverkstad `build.mjs`, 2026-11-25). GitHub Pages skickar HTML med `max-age=600` men
  skript och stilar med 14400, och Cloudflares kant håller dem lika länge; utan hashen körde
  ny HTML med upp till 4 timmar gamla filer efter en driftsättning.
  Efter en push: vänta tills nya `index.html` syns live innan någon `?v=`-adress hämtas. Hämtas den
  för tidigt sparar Cloudflare den gamla filen under den nya adressen i 4 timmar (hände 2026-12-29).
- Serveras som GitHub Pages project site under `buildapp.se/ai/`. Statisk, ingen
  backend. Typsnitten ligger i `fonts/` (inga anrop till Google Fonts).
  Kartan och Datorn-scenen ritas med three.js (WebGL).
- **`localStorage`: ingen.** Sidan sätter inga kakor och sparar ingenting i
  webbläsaren (integritet.html version 3.0). En ny nyckel kräver att
  `integritet.html` uppdateras i webbverkstad. Spelet `./terminal` sparar sina
  `term-*`-nycklar på samma ursprung men redovisar dem i sin egen
  `buildapp.se/terminal/integritet.html`.
- **Adressen bär den öppna planeten.** `#<bolagets id>` (`#anthropic`, id ur webbverkstads `data.json`) öppnar planeten vid laddning och på `hashchange`; `app.js` skriver och rensar den med `history.replaceState`. Utan karta rullar adressen till `#lista-<id>`. Avsnittens id (`#prova` till `#lar`) får därför aldrig krocka med ett bolags id.
- **Uppgiftsknapparna (2026-12-29).** Koda, Bilder, Video, Röst och Ladda ner tänder de bolag som har något för uppgiften och skriver ut vad. Svar och källor: `does` i webbverkstads `data.json`. Valet sparas inte och syns inte i adressen. Veckokollen läser inte de namnen: gå igenom `does` när modellerna uppdateras. Test: webbverkstad `directions/a/lens.test.mjs [url]`.
- **"Bäst i test" (2026-12-29).** Första knappen i samma rad ställer planeterna på rad efter bolagets högsta poäng i Arenas lista för agenter (CC BY 4.0, källan måste stå kvar), gånger 100, där 0 är en genomsnittlig modell; samma tal står i panelen och listan. Data: `test` (poäng, modell, källa, eller `null`) i webbverkstads `data.json`. Läs om fältet samtidigt som Benchmarks och när modellerna uppdateras: alla tal ska komma från samma publiceringsdag, bara ur datasetet på Hugging Face (Arenas villkor förbjuder att skrapa arena.ai). Veckokollen läser det inte. Test: webbverkstad `directions/a/lineup.test.mjs [url]`, som också kräver samma tal som i Benchmarks.
- **"Spela upp sedan 2024" (2026-12-30).** Knapp inne i "Bäst i test" som visar samma tio rader månad för månad sedan mars 2024, som poäng efter månadens etta. Det är en annan lista än Bäst i test: Arenas blindröster på textsvar (agentlistan finns bara sedan juni 2026), så ettan kan skilja sig, och tipset på kartan måste säga det. Data: webbverkstads `history.json`, inbakad i `app.js`, inget anrop från sidan. Uppdateras för hand en gång i månaden enligt webbverkstads `sections/benchmarks.sources.md`; veckokollen läser den inte. Test: webbverkstad `directions/a/history.test.mjs [url]` och `history.test.mjs`.
- **"Samma uppdrag, fyra AI:er" (`#prova`, 2026-12-30).** Första avsnittet under kartan, länkat från ingressen: en kafésida och ett litet spel, gjorda av Claude, GPT, Gemini och Mistral av samma text. Besökaren provar dem, väljer utan att veta vem som gjort vad och får sedan namnen. Allt är sparat i förväg, inget anrop till någon AI, inget val sparas eller skickas. Sidorna är `prova/<uppdrag>-<bokstav>.txt` (skriptet bredvid som `.js`, bilden som `.webp`) och öppnas i `<iframe sandbox="allow-scripts">` via `srcdoc`, eftersom zonen svarar `X-Frame-Options: DENY`. Det är kod skriven av AI på vår domän: lägg aldrig till fler sandbox-ord och länka inte direkt till filerna. Uppdrag, svar och körning: webbverkstads `prova/sources.md`. Test: webbverkstad `directions/a/sections/prova.test.mjs [url]`.
- **"Se en sida bli till" (`#vaxer` i Kom igång, 2026-12-30).** Länkad först i ingressen: fem meddelanden till Claude och en påhittad loppissida efter varje, med bild och "Prova sidan". Allt är sparat i förväg, inget anrop till någon AI, inget sparas. Filerna är `prova/loppis-1` till `-5` (`.txt`, `.js`, `.webp` och `-liten.webp` för telefon) och öppnas i `#prova`s dialog med samma spärrar; webbläsarens Bakåt stänger dialogen (ett eget steg i historiken medan den är öppen). Blocket är ingen egen sektion och har ingen menylänk. Meddelanden och körning: webbverkstads `prova/vaxer.json` och `prova/sources.md`. Test: webbverkstad `directions/a/sections/vaxer.test.mjs [url]`.
- **"Vilken AI passar din uppgift?" (`#valj`, 2026-12-29).** Andra avsnittet under kartan, länkat från ingressen: åtta uppgifter, de tre bolag vars modeller får flest blindröster, och länk till verktyget. Data: Arenas öppna dataset (CC BY 4.0, källa och licens måste stå kvar), sparat i webbverkstads `arena.json`; besökarens webbläsare hämtar inget därifrån. Platsen räknar bara bolag som säkert ligger före. Verktygslänkarna kommer ur `tools` i `data.json`. Siffrorna uppdateras för hand: spara listorna enligt webbverkstads `sections/valj.sources.md`, kör `node runs/ai-solsystem/arena.mjs <mapp>` och bygg. Veckokollen läser inte `arena.json`. Test: webbverkstad `directions/a/sections/valj.test.mjs [url]`.
- **Resan genom mitten (2026-12-22).** I kartans mitt ligger "Din idé", inget bolag: ett moln av punkter (webbverkstad `src/swarm.js`) som blir ord, kod, sida och jordklot medan de fyra texterna i `#steg` scrollar över den stillastående kartan (`#resa`, `position: sticky`). CSS avgör om resan finns; med reducerad rörelse, utan WebGL eller utan JS är texterna en vanlig rad steg. Ett textfält där besökaren skrev sin egen idé togs bort samma dag (Patrik): det lovade ett svar som sidan inte kan ge. En dator som inte hinner med får färre bildpunkter och punkter (`easeOff`). Test: webbverkstad `directions/a/dive.test.mjs [url]`.
- **Kartans plats hålls före `app.js`.** Med JS på (`@media (scripting: enabled)` i `<head>`) står `#space` 100svh högt och listan dold tills `app.js` sätter `has-3d` eller `no-webgl`; sidfotens inline-skript sätter `no-app` vid `load` om inget av dem kom, och då är listan sidan. Utan JS eller i en webbläsare utan frågan ser sidan ut som förut. Test: webbverkstad `directions/a/first-paint.test.mjs [url]`.
- Innehållsmenyn under kartan (`nav.toc`) fylls av bygget ur avsnittslistan, följer med sidan och markerar avsnittet (webbverkstad `src/nav.js`); frågorna sist i `#start` (`.pick`) drivs av radioknappar och `:has()` i `sections/start.css`, utan skript.
- **`koll.md` är checklistan som fil** (`buildapp.se/ai/koll.md`, serveras som `text/markdown` eftersom repot har `.nojekyll`). Bygget skriver den ur `sections/koll.html` i webbverkstad, och prompten i `#koll` pekar agenten dit. Ändra aldrig filen här: ändra punkten i `koll.html` och bygg.
- Adressfältet i `#koll` (`sections/koll.js`) byter bara `href` på länkarna som har `data-u` (mallar med `{url}`, `{raw}`, `{host}`, `{domain}`). Inget sparas och inget skickas förrän läsaren klickar. En ny testlänk får `data-u` först när formatet öppnats en gång och visat verktyget med adressen ifylld. Bara ett punktat namn med en toppdomän av bokstäver räknas som adress (inte IP-adresser eller `localhost`); raden under fältet visar namnet som det skrevs.
- Utfällbara rader med en prompt att kopiera (`.fold`, `.prompt`, `.copybtn`) stilas en gång i `sections/start.css` och används av idéerna i `#start` och av `#strul`, som därför saknar egen CSS-fil. Kopieraknappen är `[data-copy]` i `sections/grilla.js`; med JS på är knapparna osynliga tills `grilla.js` satt `has-copy` på `<html>`, utan JS finns de inte.
- **Benchmarks står på två ställen i webbverkstad:** diagrammet i `sections/benchmarks.js` och tabellen i `sections/benchmarks.html`. Ändra båda, och kör `node directions/a/sections/benchmarks.test.mjs [url]`, som kräver att de är lika.
- **Modellkollen.** `.github/workflows/model-check.yml` kör `model-check.mjs` varje måndag: modellnamnen i `index.html` och `sections/benchmarks.js` jämförs med models.dev, och läget från senaste genomgången ligger i `model-check.json`. Nya modeller och ändrade priser hamnar i ett ärende i repot; sidan ändras aldrig av kollen. När sidans modeller uppdaterats: `node model-check.mjs --save` och pusha filen, annars ligger ärendet kvar. Test: `node --test model-check.test.mjs`.
- `quiz-data.js` (`QUIZZES`) ligger kvar bara för att spelet `buildapp.se/terminal/`
  läser `/ai/quiz-data.js` till sin bossfråga. Den är inte del av sidan; ändra
  eller ta bort den bara tillsammans med spelet.

```mermaid
graph LR
  subgraph WV["webbverkstad, lokalt"]
    SRC[runs/ai-solsystem]
    BUILD[build.mjs riktning a]
  end

  REPO[Det här repot, bara byggda filer]
  PAGES[GitHub Pages buildapp.se/ai]
  USER[Webbläsare]
  TERM[Spelet buildapp.se/terminal]

  subgraph PAGE["Sidan"]
    HTML[index.html och app.js]
    THREE[three.js WebGL]
    SECT[sections/ css och js]
    FONTS[fonts/ självhostade]
  end

  SRC --> BUILD
  BUILD -->|kopiera runtime-filer| REPO
  REPO -->|git push till main| PAGES
  USER --> PAGES
  PAGES --> HTML
  HTML --> THREE
  HTML --> SECT
  HTML --> FONTS
  TERM -->|läser quiz-data.js| PAGES
```

## Stack

- Frontend: statisk HTML, CSS och vanilla JS med three.js (WebGL), inget ramverk
- Kod: JavaScript; källan och bygget ligger i webbverkstad, inte här
- Data: ingen backend, inga kakor, ingen localStorage
- Tester: `node contrast.test.js` (WCAG-kontrast för färgtokens), `node --test contrast-math.test.js` (formlerna), `node csp.test.js` (CSP-hashar)
- Hosting: GitHub Pages, buildapp.se/ai

## Historik

- Den förra sidan (en fil `index.html` med byggordningskarta i elva stationer och
  en kurerad Claude Code-lista, ljus palett `--p1`..`--p5`) ersattes 2026-10-27 av
  solsystemssidan. `logo.png` föll då bort (inget refererade den längre).
- Quizet `quiz.html` (2026-10-16) togs bort 2026-10-27 på Patriks begäran.
- Workern `orgutveckling-votes` (röstning, förslag) avvecklades 2026-09-16:
  skriptet och KV-namnrymden `VOTES` raderade i Cloudflare, `worker/` borttagen
  ur repot (en lokal, ospårad `worker/.wrangler/` kan finnas kvar på disk).
- Spelet `./terminal` flyttade 2026-10-17 till eget repo `buildapp-se/terminal`
  (`C:\dev\terminal`), live på `buildapp.se/terminal/`.

## Constraints

- Färgtokens i `:root` i `index.html` måste klara WCAG-kontrast mot den mörka
  botten. `node contrast.test.js` läser tokens ur `index.html` och kräver 4,5:1
  för text- och signalfärger och 3:1 för benchmarkfärgerna, mot `--space` och
  `--sheet`.
  Själva formlerna ligger i `contrast.js` och har egna tester med WCAG:s
  referensvärden: `node --test contrast-math.test.js`. Mutationstest:
  `npm i --no-save @stryker-mutator/core && npx stryker run` (`stryker.config.json`).
- Båda sidorna har en `<meta http-equiv="Content-Security-Policy">` där
  inline-skript bara tillåts via sha256-hash. Ändras ett inline-skript (eller
  läggs ett till) måste hashen i samma sidas meta-CSP bytas, annars blockeras
  skriptet. `node csp.test.js` kontrollerar det och skriver ut rätt hash. Inga
  `on…=`-attribut. Ny extern källa (skript, typsnitt, bild, anrop) kräver att
  policyn utökas.

## Design

Design, färgroller, typsnitt (Unbounded, Familjen Grotesk) och layout står i
`runs/ai-solsystem/directions/a/DESIGN.md` i webbverkstad. Den är källan; här
upprepas den inte.

## Environments and operations

Sidan driftsätts av `git push` till `main`, GitHub Pages bygger automatiskt.
Ingen backend finns att driftsätta.

## Audits
Read by the cockpit Audits tab. One `- Label: YYYY-MM-DD, result` per check; conventions in elwyn-dash `docs/security.md`.

- OWASP Top 10: 2026-12-23, pass, code read by Claude (page source, model-check and its workflow): innerHTML only gets own build data, typed address stays in the browser (tested), hashed script-src CSP on both pages (`csp.test.js`), workflow limited to contents read and issues write, no key patterns in tracked files; 1 low fixed: raw price text from models.dev into the issue. Not covered: vendored `three.js`, zone settings, git history
- Headers: 2026-09-16, pass, 6 of 6 on buildapp.se via a host-scoped Transform Rule on the zone, measured after the change
- Search Console: 2026-09-16, warn, in the buildapp.se sitemap (9 URLs accepted, 0 errors), per-URL indexing not read
- TLS: 2026-09-16, pass, SSL Labs A+ on buildapp.se, TLS 1.2 minimum and HSTS since today
- Lighthouse: 2026-12-23, pass, live mobile, median of 3: performance 95 (95, 95, 75), a11y 100, best practices 100, SEO 100, LCP 2.1 s, TBT 170 ms, CLS 0.004 (same day before the shader fix: performance 57, TBT 7,760 ms)
- Markup: 2026-09-16, pass, W3C 0 errors, 0 broken links
- npm audit: 2026-09-24, n/a, no package.json
- Secrets: 2026-09-24, pass, gitleaks 0 findings in 37 commits
- Actions: 2026-12-23, pass, zizmor 0 findings on model-check.yml (contents read, issues write, no secrets)
- WCAG 2.2 AA: 2026-11-25, warn, axe 4.14.0 0 violations on index.html and integritet.html live (390 px with 4x CPU and Slow 4G, 1440 px, after scrolling and 8 s of animations); integritet reflow fixed at 320 and 188 px (99ab412); keyboard pass 2026-11-24, screen reader not tested (before: 2026-11-04, warn, axe 4.10.3 0 violations, local)
- UX: 2026-12-23, warn, 5 of 8 script checks pass on a local copy (index, integritet, --interact), none fail; open: 12 choices in the contents menu, address field in Koll not kept after reload (nothing is stored, by design), "Qwen" and "Llama" 39 and 42 px wide; no new screenshot review (before: 2026-11-24, warn, 6 of 7 script checks pass (Zeigarnik skipped: no text fields) on a local copy of buildapp.se/ai, index and integritet, --interact; Fitts warn left after fixing 11 narrow targets (7 sort buttons and list links under 44 px wide, 4 hosting guide links just under 44 px high): MCP asterisk 28 px wide (deliberate, WCAG pass) and inline text links (WCAG inline exception); screenshot review 390 and 1440 px ok (before: 2026-09-24, warn, 5 of 6))
- Headers (automated): 2026-12-23, fail, https://buildapp.se/ai/: the CSP header has no script-src (zone rule, shared by all of buildapp.se); the page itself has a meta-CSP with script hashes, which this check does not read
- npm audit (automated): 2026-10-06, n/a, No package.json in repository; evidence C:/dev/aifabriken/.runs/audits/2026-10-06-batch-a/ai.json
- Secrets (automated): 2026-12-23, pass, 2 targets (git, dir); 0 findings
- Actions (automated): 2026-12-23, pass, zizmor 0 high, 0 medium, 0 low
- Markup (automated): 2026-12-23, pass, https://buildapp.se/ai/: 0 HTML findings, 0 broken links; 178 external links not checked
- WCAG 2.2 AA (automated): 2026-12-23, needs-review, axe 4.14.0 live: 0 violations, contrast over the map and 3 label names left for manual review
- OG image: 2026-10-27, pass, 1200x630 PNG, https://buildapp.se/ai/og.png (new page)
- Database: 2026-10-27, none, no storage (no cookies, no localStorage since the new page)
- ZAP baseline: 2026-10-27, n/a, static site on GitHub Pages with no server, cookies or forms; headers, TLS and markup are covered by their own columns, so a passive ZAP scan would repeat them
- Dependabot: 2026-10-29, pass, 0 open alerts
- Mutation: 2026-11-04, pass, Stryker 97,50 % on contrast.js (78 of 80, before 64,47 %), 2 survivors reviewed as equivalent; page scripts are DOM and three.js UI built in webbverkstad, not mutation tested
