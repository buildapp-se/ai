# Backlog

## Rester från flytten till buildapp.se

- [x] `og.png` omgjord 2026-08-27. Rubriken är nu sidans faktiska, "Every name, in
  the right order", och märket är kartans ryggrad. Den gamla bilden hade röstpil,
  bock och kickern "Curated · Ranked · Voted", alltså tre påståenden om funktioner
  som inte finns kvar. Renderingskommandot står i `og.source.html`.
- [x] Byt kontaktmailen från `kontakt@orgutveckling.se`. Löst 2026-10-27 med nya sidan: sidfoten visar `kontakt@buildapp.se`.

## Innehåll

- [x] Fler resurser i den kurerade listan. Stängd 2026-10-27: listan fanns på den gamla sidan, som ersatts. Innehållet i nya sidan ändras i webbverkstad `runs/ai-solsystem` (avsnittet `lar`).

## Quiz

Quizet borttaget 2026-10-27 på Patriks begäran; öppna punkter (resultattext, förklaringar, dubbletter, illustrationer, engelska) stängda med det. `quiz-data.js` kvar för spelets bossfråga.

## Spelet

Flyttat till `buildapp-se/terminal` 2026-10-17, backloggen där. Kvar här:

- [x] Länka spelet `buildapp.se/terminal/` från `index.html` (kort under station 03) och quizets toppfält. Gjort 2026-10-17 (quizet borttaget 2026-10-27).

## Granskning 2026-10-06

Fynd från den automatiska sviten (aifabriken `tools/audit-suite.ts`: headers, npm audit, secrets, Actions, markup, axe). Mätvärdena står som `(automated)`-rader under `## Audits` i CONTEXT.md.

- [x] `[P3]` Markup: en `<link>` i `<head>` behåller `as`-attributet efter att `rel` bytts från `preload` till `stylesheet` (html-validate `attribute-misuse`, renderad DOM, `head > link:nth-child(21)`). Ofarligt, men ger fail i kolumnen: ta bort `as` i onload-bytet. Gjort 2026-10-06 (1b1cfa9): renderad DOM har `rel=stylesheet` utan `as`, html-validate `attribute-misuse` 0. Grenen `batch/2026-10-06` mergad till `main` och deployad 2026-10-07 på Patriks order.
- [x] `[P3]` WCAG: axe hittar 0 fel men kan inte avgöra kontrasten på 135 element. Manuell kontrastkontroll återstår. De 61 externa länkarna kontrolleras inte av sviten.
  Gjort 2026-10-06: beräknad kontrast för all synlig text (274 till 325 element per läge) i sv/en, kort/lista, 390 och 1280 px, efter att animationerna kört klart. Enda fyndet var kortens pil `→` (1,29:1), ren dekor, nu `aria-hidden`. Inte täckt: hover- och fokuslägen, tangentbordsgenomgång. Externa länkar: 62 unika, 60 svarar 200, `claude.ai` och `openai.com/codex` svarar 403 på skript (botskydd, inte trasiga).
- [x] P2 OWASP 2026-10-30 (Mistral Large, kontrollerat live av Claude): `Content-Security-Policy` på buildapp.se har ingen `script-src` (bara frame-ancestors, base-uri, object-src), och `index.html` och `integritet.html` har inline-skript. Antingen meta-CSP med hashar per sida eller `script-src` i zonens Transform Rule, som delas med alla sajter under buildapp.se.
  Åtgärdat 2026-11-04 i PR #1 (mergad 2026-11-04): meta-CSP med hash per sida plus `csp.test.js`. Överfört till webbverkstad 2026-11-05 (4a51ec7).

## Godkända förslag 2026-12-02

De tre förslagen med `ja` i elwyn-dash `docs/proposals.json`. Byggda i webbverkstad `runs/ai-solsystem`, testerna ligger där (`directions/a/deep-link.test.mjs`, `directions/a/sections/start-pick.test.mjs`, båda tar en adress som argument).

- [x] `[P2]` Funktion: direktlänk till varje planet, till exempel `buildapp.se/ai/#anthropic`. Adressen öppnar planeten direkt, en öppnad planet (klick, Föregående, Nästa) skriver sitt id i adressen, Tillbaka till kartan rensar det, och en sådan länk längre ner på sidan rullar upp till kartan och öppnar planeten. Utan WebGL eller `three.js` rullar samma adress till bolaget i listan (`#lista-anthropic`). Avsnittens ankare rörs inte, inget sparas i webbläsaren. Gjort 2026-12-02 (webbverkstad 5cc020e, här 7ea0daf): `deep-link.test.mjs` föll före på alla steg och ger PASS efter, lokalt (Chromium, WebKit) och live.
- [x] `[P2]` Funktion: innehållsmeny under kartan med länk till alla elva avsnitt, så att den som kommer tillbaka för hostingkorten eller checklistan slipper scrolla. Vanlig `<nav>` utan skript; bygget fyller den i avsnittens ordning. Gjort 2026-12-02 (webbverkstad d2948d7, här 02f504c): live vid 1440 px (med karta och med `three.js` blockerad) och 390 px är länkarna de elva avsnitten i sidans ordning, alla minst 44 px höga, ingen sidledsscroll, och Hosting landar på avsnittet.
- [x] `[P2]` Funktion: tre frågor sist i Kom igång ("Vilken väg passar dig?": vad ska byggas, inloggning eller databas, installera något) som pekar ut verktyg och hosting efter sidans egen tumregel, med länk till pristabellen (`#start-kostar`) och Hosting. Inga priser upprepas, inget skript (radioknappar och `:has()` i `start.css`), inget sparas, så `integritet.html` är orörd. Gjort 2026-12-02 (webbverkstad 3263142, här bbc475c): `start-pick.test.mjs` föll före och ger PASS efter för alla åtta kombinationer, länkarna och piltangenterna, lokalt (Chromium, WebKit, Firefox) och live.
- [ ] `[P3]` `[ready-for-human]` Texten i "Vilken väg passar dig?" (rubrik, tre frågor, sex svar, fyra förslagsrader) är skriven av Claude ur sidans befintliga formuleringar. Patrik läser och justerar i webbverkstad `sections/start.html`. Samma gäller de elva korta namnen i innehållsmenyn (`TOC` i `build.mjs`).

## Godkända förslag 2026-12-03

Förslagen Patrik godkände 2026-12-02 för det här repot. Byggda i webbverkstad `runs/ai-solsystem`, testerna ligger där och tar en adress som argument (`directions/a/sections/koll-url.test.mjs`, `directions/a/sections/fold-prompts.test.mjs`, `directions/a/koll-md.test.mjs`).

- [x] `[P2]` Funktion, förslag dcadf137adc3f7dc: adressfält överst i `#koll`. Läsaren skriver sin adress en gång, och åtta test öppnas med den ifylld: SSL Labs, Mozilla Observatory, WAVE, PageSpeed Insights, opengraph.xyz, Favicon checker, Blacklight och internet.nl. Raden under fältet säger vilka. Inget sparas, och adressen skickas inte förrän läsaren klickar. Gjort 2026-12-03 (webbverkstad e146814, här ee8c11d): varje format öppnat en gång mot example.com i Chromium och visade verktyget med adressen på plats; `koll-url.test.mjs` föll före och ger PASS efter, lokalt och live (åtta länkar, fyra ogiltiga inmatningar återställer dem, inget anrop bär adressen, inget lagrat).
- [ ] `[P3]` `[ready-for-human]` Tre test i `#koll` fylls inte i: securityheaders.com, W3C-validatorn och W3C:s länkkontroll svarade 403 med Cloudflares robotkontroll i headless Chromium 2026-12-03, så deras länkformat (`?q=`, `/nu/?doc=`, `?uri=`) är inte provade och länkarna går till verktygens startsidor som förut. Prova i en vanlig webbläsare och lägg till `data-u` i webbverkstad `sections/koll.html`.
- [x] `[P2]` Funktion, förslag f860510404f9543a: checklistan som fil på `buildapp.se/ai/koll.md` (28 punkter i 7 grupper, med verktyg, länk och gräns per punkt, till exempel SSL Labs betyg A och PageSpeed 90), och prompten i `#koll` säger nu "Läs https://buildapp.se/ai/koll.md och gå igenom min sida mot listan" i stället för en handskriven kopia. "Lätt att använda" är med igen. Gjort 2026-12-03 (webbverkstad 006bed1, här a8b7760): bygget skriver filen ur avsnittets HTML och stannar om en punkt inte följer mönstret; `koll-md.test.mjs` föll före och ger PASS efter, lokalt och mot live (filen svarar 200 som `text/markdown`, identisk med repot).
- [x] `[P2]` Funktion, förslag ab0969093958498a: fyra idéer under steg 1 i `#start` (en sida om dig själv, en inköpslista, en frågesport, en sida för en förening). Varje rad fäller ut en färdig första prompt med kopieraknapp, och prompten slutar med Grilla-intervjun. Steg 1 länkar dit. Gjort 2026-12-03 (webbverkstad c745ddd och b87efb6, här 5d4f768 och 210460f): `fold-prompts.test.mjs` föll före och ger PASS efter, lokalt och live (varje rad öppnas ensam, knappen kopierar radens egen text, raderna minst 44 px höga).
- [x] `[P2]` Funktion, förslag 8049889e7fd4b4a3: nytt avsnitt "När det strular" (`#strul`) efter Hosting, med i innehållsmenyn (nu tolv länkar). Fem fel: GitHub Pages visar 404, sidan uppdateras inte, push nekas, gratiskvoten tar slut, agenten ändrar samma sak fram och tillbaka. Varje rad har en mening om orsaken och en prompt att kopiera. Ingen `strul.css`: raderna delar stil med idéerna (`start.css`). Gjort 2026-12-03 (webbverkstad 4ff1b40, här 73638db): samma test, PASS lokalt och live; 1440 och 390 px utan konsolfel eller sidledsscroll.
- [ ] `[P3]` `[ready-for-human]` Texterna i de två nya delarna är skrivna av Claude: fyra startpromptar och ingressen i `#start-ideer`, fem orsaker och fem promptar i `#strul`, rubriken "Ingen idé än? Börja med en av de här" och raden under adressfältet. Patrik läser och justerar i webbverkstad `sections/start.html`, `sections/strul.html` och `sections/koll.html`.
- [x] `[P2]` Funktion, förslag 8fae7d87e601e662: veckokoll av modeller och priser (`.github/workflows/model-check.yml`, måndagar, och `model-check.mjs`). Jämför med models.dev, som inte kräver någon nyckel, och öppnar, uppdaterar eller stänger ett ärende tilldelat Elwyndaz. Gjort 2026-12-23 (506ed30, 3cdec21): `node --test model-check.test.mjs` 6 gröna, zizmor 0 fynd, provat i Actions från en tillfällig gren (nu borttagen): ärende öppnat, uppdaterat vid nästa körning utan dubblett, och stängt när inget skilde. Provärendena är #5, #6 och #7, alla stängda. Första versionen gav en dubblett (#6), eftersom `gh issue list --author` går via sökindexet.
- [x] `[P3]` Resten av förslag 8fae7d87e601e662: veckokollen får ingen nyckel till Artificial Analysis, den är som förut (Patriks svar 2026-12-29). Ärendet säger bara att kostnaden troligen är gammal när ett pris ändrats. 15 av sidans 45 modeller finns inte hos models.dev och kollas inte alls (ärendet räknar upp dem).

## UX-audit 2026-11-24

- [x] `[P3]` Fitts: tryckytor under 44 px på telefon (390 px). Sorteringsknapparna i tabellhuvudet i `#start` ("Pris", 34 px bred) och `#verifiera` ("Edge" 30, "Firefox" 42, "Safari" 37), listlänkarna "Arena" och "METR" i `#benchmarks` (42) och "dcg" i `#verktyg` (26), samt fyra guidelänkar i `#hosting` (`.h-guides`, strax under 44 px höga). Gjort 2026-11-24: `min-width`/`min-height: 44px` i källan (webbverkstad f6adce4) och kopierat hit; ux-checks visar inga av dem längre, skärmbilder 390 och 1440 px visuellt oförändrade.
- [ ] `[P3]` Fitts, kvarstår medvetet: MCP-asterisken `.v-star` i `#verifiera` är 28 x 44 px (vald 2026-11-04, klarar WCAG 2.5.8), och textlänkarna "Qwen" och "Llama" i `#andra` (39 och 42 px breda, `inline-block` i löptext) samt två inline-länkar i `#hosting` och `#benchmarks` figcaption. Löptextlänkar omfattas av WCAG:s undantag; bredare yta skulle ändra textflödet. Patrik avgör om asterisken ska bli 44 px.
- [x] (inaktuell 2026-11-24: grinden på webbverkstads main ger PASS på `index.html` och `integritet.html`; timeouten finns enligt webbverkstads BACKLOG på grenen `review/candidates-2026-11-04`) `[P3]` Gaten `node C:/dev/webbverkstad/gates/check.mjs` ger ingen PASS för sidan: `waitForMotionEnd` når timeout efter 6 s (kartan animerar hela tiden). Samma på oförändrad `main`, alltså inte orsakat av ändringen ovan. Rättas i webbverkstads gate.

## Buggjakt 2026-11-24

- [x] `[P2]` Tangentbord: med en planet öppen bytte en pil i benchmarks-tabellen planet och flyttade fokus upp till kartans panel, och Esc i Datorn ("Esc visar hela igen") stängde också planeten och flyttade fokus till kartan. Kartans `keydown` lyssnade på hela sidan. Rättat 2026-11-24 i webbverkstad 1f81f47: bara händelser inifrån `#space`, eller från `body` medan kartan syns. `map-keys.test.mjs` (webbverkstad, run-mappen) fäller före och ger PASS efter, lokalt och live (buildapp.se/ai, 6d9e865).
- [x] `[P3]` WCAG 3.1.2: knappen English satte `lang=en` på hela sidan, även på avsnitten som bara finns på svenska. Rättat 2026-11-24 (webbverkstad 1f81f47): avsnitten ligger i en `<div lang="sv">`, sektionernas positioner oförändrade vid 390 och 1440 px.
- [x] `[P3]` Om `three.js` inte laddas (blockerad i testet) kastar `app.js` direkt: listan står öppen men ingressen säger fortfarande "Klicka eller tryck på en planet", och kartans yta står tom. Rättat 2026-11-24 (webbverkstad a29eb4d): sidan får `no-webgl` som utan WebGL, inga skriptfel, även i Datorn. `no-three.test.mjs` (webbverkstad, run-mappen) fäller före och ger PASS efter.
- [x] `[P3]` `integritet.html` sa "Version 2.8 och tidigare" om den förra sidan; den sista var 2.9 (5909159). JSON-LD `dateModified` 2026-10-28 är nu 2026-11-24. Rättat 2026-11-24 (webbverkstad f8a8acd).

## Fart och tillgänglighet 2026-11-25

Mätt live med Playwright (Chromium), 390 px med 4x CPU-strypning och Slow 4G (562,5 ms, 1,4 Mbit/s) samt 1440 px utan strypning, efter scroll genom hela sidan. CLS räknas som största sessionsfönster.

- [x] `[P2]` `integritet.html` hoppade när typsnitten byttes in: CLS 0,24 vid 390 px (stycket och listan under rubriken flyttade sig). Rättat 2026-11-25 (webbverkstad a51fbbb, här 99ab412): `<link rel="preload">` för de tre typsnitt sidan använder. Live efter: CLS 0, LCP 0,78 s före och 1,13 s efter (typsnitten hinner fram före första bilden). 1440 px: CLS 0,002 före, 0 efter.
- [x] `[P3]` `integritet.html` flödade inte om vid smal bredd: rubriken "Integritetspolicy" 5 px för bred vid 320 px och länken "Integritetsskyddsmyndigheten" sköt ut sidan vid 188 px (200 % zoom på 375 px), webbverkstads grind X10 och X9. Rättat i samma commit: rubrikens minsta storlek `min(1.8rem, 8.6vw)` (oförändrad från 390 px och uppåt) och `overflow-wrap: break-word` på `body`. Live: `scrollWidth` 188 vid 188 px och 320 vid 320 px.
- [x] `[P3]` Grinden `check.mjs` gav X3 på `integritet.html`: den öppnar sidan som `file://`, där en font-preload med `crossorigin` blockeras av CORS (origin null). Över http laddas varje typsnitt en gång (4 anrop före och efter). Rättat 2026-11-25 i grinden (webbverkstad 5716939): Chromium startar med `--allow-file-access-from-files`, nytt test `font-preload.html` föll före och går igenom efter, `npm test` 21 gröna, grinden PASS på `index.html` och `integritet.html`.
- [x] `[P3]` `index.html` hoppade vid 390 px när `app.js` startade: listan och innehållsmenyn syntes från första målningen och sköts 100svh ner när kartan kom. Mätt igen 2026-12-08 live (4x CPU, Slow 4G, utan cache): kartan kom efter 8,9 s och gav CLS 0,189, inte 0,055 till 0,067 som stod här (menyn kom till 2026-12-02 och de små skiften vid 2 s är typsnittsbytet). Rättat 2026-12-08 (webbverkstad ad9c4f0, här 0455142) utan nytt inline-skript i `<head>`: `@media (scripting: enabled)` håller kartans plats och döljer listan tills `app.js` sätter `has-3d` eller `no-webgl`; har inget av dem kommit vid `load` sätter sidfotens skript `no-app` och listan syns. Lokalt CLS 0,004. `first-paint.test.mjs` (webbverkstad, run-mappen) föll live med 0,189 och ger PASS lokalt, även med `app.js` blockerad och utan JS. Utan WebGL hoppar sidan nu i stället tillbaka till listan när `app.js` sätter `no-webgl`.
- Inte åtgärdat, inget fel: inga `<img>` på sidorna (kartan och Datorn är canvas), 0 renderblockerande anrop, `unbounded-latin-400` används inte av någon text och hämtas inte av besökare (bara när axe kör). Filerna har inga hashar i namnet och GitHub Pages sätter `max-age=600` (HTML) och Cloudflare 14400 (övrigt); längre cache kräver hashade filnamn i webbverkstads bygge.

## Scenariojakt 2026-11-25

Skript i `%TEMP%/aifabriken-lanes/p3-ai/` (Playwright, Chromium), mot en lokal kopia serverad under `/ai/`.

- [x] `[P3]` Smal bredd: `index.html` blev 316 px bred vid 188, 250 och 300 px (200 % zoom på en telefon). De dolda `.bm-long` i benchmarks-tabellen (`position: absolute`) hamnade utanför tabellens scrollruta, diagrammet är minst 300 px, verifiera-tabellens fyra kolumner klämde verktygsnamnen till 0 px, listans faktarad och rubriken var för breda. Rättat 2026-11-25 (webbverkstad 65966cf): `position: relative` på `.bm-table-wrap`, under 316 px scrollar diagrammet och verifiera-tabellen i sig själva och namnet får en egen rad, `.facts` som flex med radbrytning, h1 minst `min(1.7rem, 8.6vw)`, `overflow-wrap: break-word` på `body`. `reflow.test.mjs` (webbverkstad, run-mappen) föll före och ger PASS efter; varje elements ruta identisk vid 390 och 1440 px före och efter; grinden PASS.
- [x] `[P3]` Storleksbyte mitt i en flygning (telefonen vrids under introts 2,8 s, eller fönstret ändras under flygningen tillbaka från en planet) landade i posen för den gamla storleken: efter 390 till 1440 px under introt ritades kartan märkbart mindre än vid en ny laddning. Rättat 2026-11-25 av en parallell session (webbverkstad 12470ac, här 2223b54); `s5-resize-entrance.mjs` från det här passet kört igen efter rättningen, se HANDOFF.
- [x] `[P3]` Efter en driftsättning körde en återkommande besökare upp till 4 timmar ny `index.html` (`max-age=600`) med gamla `app.js`, `three.js` och `sections/*` (`max-age=14400`). Provat med fyra tidigare driftsättningar (aca1c56, 6d9e865, bf0146f, b7e046e): inga skriptfel, kartan och panelen fungerar, men efter b7e046e saknade kartan Microsoft (9 planeter) tills cachen gick ut. Samma sak hos Cloudflares kant: efter driftsättningen av reflow-rättningen ovan svarade `sections/*.css` live med `cf-cache-status: HIT` och den förra versionen, så `reflow.test.mjs` föll live. Rättat 2026-11-25 (webbverkstad 8d119c1): bygget sätter `?v=<innehållshash>` på varje lokal `.js` och `.css` i `index.html`; ombyggnaden är idempotent, alla 17 adresser svarar 200 lokalt, grinden PASS, `npm test` 20 gröna, `no-three.test.mjs` matchar nu `three.js?v=`. CSP:n berörs inte (bara inline-skript har hash).
- Provat utan fel: bredd ändras med en planet öppen (1440 till 390, nästa, tillbaka, 844x390), varje avsnittsskript, `three.js`, typsnitten och CSS blockerade (inga skriptfel; utan `three.js` försvinner bara kartans etiketter, listan är sidan), engelska med en planet öppen, ut till `integritet.html` och tillbaka (sidan laddas om på svenska, som `integritet.html` säger), dold flik, och inga anrop alls efter laddningen, så en flik som står öppen över en driftsättning hämtar inget nytt. Två flikar delar inget: sidan har ingen lagring.

## Nattpass 2026-12-08

- [x] `[P3]` Ogiltig HTML (webbverkstads BACKLOG, html-validate 11.24.0 `standard`, 2 fel): `<figcaption>` i grilla-chattens rubrikrad, inuti en `<div>` och `aria-label` på `<pre class="v-term">` utan roll. Rättat 2026-12-08 (webbverkstad 99f2b37, här fdac756): rubriken är en `<p class="g-cap">` som figuren pekar på med `aria-labelledby`, terminalen har `role="figure"`. html-validate 0 fel på `index.html` och `integritet.html`, båda figurerna har namn i tillgänglighetsträdet, rutorna identiska vid 390 och 1440 px.

## Nattpass 6 2026-12-08

- [x] `[P3]` Utan JavaScript visade sidan tolv knappar "Kopiera" (grilla, verifiera, koll och de nio utfällbara promptarna i `#start` och `#strul`) som inte gjorde något: kopieringen sitter i `sections/grilla.js`. Funnet headless vid 390 px med `javaScriptEnabled: false`: 12 synliga `[data-copy]`. Rättat 2026-12-08 (webbverkstad b07ba54): `@media (scripting: none) { [data-copy] { display: none; } }` i `index.html`, prompttexten står kvar att markera. Med JS på är sidan oförändrad (regeln gäller bara utan skript). `first-paint.test.mjs` (webbverkstad, run-mappen) föll före med "JS off: 12 Kopiera buttons shown that cannot copy" och ger PASS efter. Kvar medvetet: blockeras bara `grilla.js` med JS på syns knapparna fortfarande.

## Nattpass 8 2026-12-09

- [x] `[P3]` Fitts: verktygslänkarna i planetpanelen och listan ("ChatGPT", "Codex", 39 länkar) hade bara textens 20 px som tryckyta, vid 360, 390 och 1440 px i Chromium och WebKit; UX-auditen 2026-11-24 öppnade ingen planet och såg dem inte. Rättat 2026-12-09 (webbverkstad 3d3980c): `.tools a::after` med `inset: -12px 0` ger upp till 44 px, där två enradiga rader står tätt delar länkarna på mellanrummet (minst 31 px). Raderna står på samma pixel före och efter (alla 39 radrutor jämförda i båda motorerna och tre bredderna), fokusringen är oförändrad. `tools-tap.test.mjs` (webbverkstad, run-mappen) mäter ytan med `elementFromPoint`: föll före med 20 px och ger PASS efter. Full 44 px på varje rad kräver större radavstånd i panelen, en synlig ändring som Patrik får avgöra.

## Nattpass 10 2026-12-09

- [x] `[P2]` WCAG 1.4.4 och 1.4.10: med 200 % textstorlek (Firefox med standardtypsnittet 32 px, samma som inställningen Teckenstorlek) blev sidan 477 px bred vid 360 och 390 px. Webbläsartabellen i `#verifiera` behöll fyra kolumner på 3,6rem (115 px var) bredvid namnet, så namnen ("Codex", "Playwright") stod en bokstav per rad och Safari-kolumnen låg utanför skärmen; trappans staplar sköts ut över vänsterkanten. Staplarna låg utanför vänsterkanten även vid 188 och 250 px med vanlig text, vilket `reflow.test.mjs` inte ser eftersom det bara mäter `scrollWidth`. Rättat 2026-12-09 (webbverkstad cb2f6a3, här 34a8781): tabellens smala läge följer textstorleken (`max-width: 19.6875em`, alltså 315 px vid 16 px text), staplarna har ett tak i procent och stegen `min-width: 0`. Vid vanlig text står varje ruta på samma pixel som förut från 300 px och uppåt (Chromium, 300 till 1440 px); vid 188 och 250 px blir staplarna smalare och stegen högre. `text-zoom.test.mjs` (webbverkstad, run-mappen, Firefox) föll före och ger PASS efter. Långa ord i trappans rubriker bryts mitt i ordet vid 200 % text ("skärmbil" på en rad, "der" på nästa), läsbart men inte snyggt.
- Provat utan fel: Firefox vid 360, 390 och 1440 px (inga skriptfel, ingen sidledsscroll), tangentbord i Firefox genom hela sidan vid 390 och 1440 px (278 och 279 stopp, alla med fokusring och på skärmen).

## Nattpass 14 2026-12-09

Tomma lägen och fellägen, headless Chromium mot en lokal kopia under `/ai/` vid 390 och 1440 px. Skript i `%TEMP%/aifabriken-lanes/natt14-ai/`.

- [x] `[P3]` Adressfältet i `#koll` fyllde i de åtta testen med sådant som inte är en adress: `...`, `.se`, `www.`, `minsida.`, `192.168.1.1`, och `min sida.se` som `min%20sida.se`; raden under sa "De här testen öppnas nu med ... ifylld". `räksmörgås.se` visades som `xn--rksmrgs-5wao1o.se`, `kontakt@minsida.se` skickade med `kontakt@` till WAVE och PageSpeed, och `minsida` eller `localhost:3000` gav ingen återkoppling alls. Rättat 2026-12-09 (webbverkstad a734a52): bara punktade namn med en toppdomän av bokstäver godtas, raden visar namnet som det skrevs, användardelen tas bort, och den som lämnar fältet med något annat får "Det där ser inte ut som en adress på nätet. Skriv den som minsida.se, så öppnas testen med den ifylld." Medan man skriver är raden tyst, så skärmläsare inte läser upp ledtråden vid varje tecken. `koll-url.test.mjs` föll före och ger PASS efter.
- [x] `[P3]` Kom `grilla.js` aldrig fram (nätet försvann mitt i laddningen, blockerad) stod Kopiera-knapparna kvar och gjorde ingenting. Rättat 2026-12-09 (webbverkstad a734a52): med JS på är knapparna osynliga, med platsen kvar, tills `grilla.js` sätter `has-copy` på `<html>`, så inget flyttar sig när den kör. `first-paint.test.mjs` har fallet `grilla.js blocked`, föll före och ger PASS efter.
- [ ] `[P3]` `[ready-for-human]` Ledtråden i adressfältet ovan är skriven av Claude. Patrik läser och justerar i webbverkstad `sections/koll.js`.
- Provat utan fel: offline efter laddningen (scrolla hela sidan, planet med pil, adressfältet, benchmarks-filtret: inga skriptfel), varje skript avbrutet som vid nätfel (`app.js` och `three.js` ger listan, `benchmarks.js` lämnar texten "Diagrammet kräver JavaScript. Samma siffror finns i tabellen nedan.", `start.js` vanliga tabeller utan sortering, `koll.js` håller fältet dolt), adresser som `#finnsinte`, `#lista-finnsinte`, `#%E0%A4%A` och 5 000 tecken (kartan står kvar, inga fel), och 4 000 tecken i adressfältet (ingen sidledsscroll). Tom `localStorage` är inget läge här: sidan sparar ingenting.

## Resan genom mitten 2026-12-22

- [ ] `[P3]` `[ready-for-human]` Texterna i de fyra stegen och sidfoten är skrivna av Claude. Patrik läser och justerar i webbverkstad `shared/render.js`.
- [x] `og.png` omgjord 2026-12-22 från den riktiga kartan (`og.source.html` + `og.map.jpg`). Nästa byte: höj `?v=` i `index.html`.
- [x] Benchmarks och alla tio bolagens modeller, priser och länkar uppdaterade 2026-12-22.
- [ ] `[P3]` Obekräftat, stå kvar vid försiktig text: om Muse Video 2 fungerar i Sverige, och om gratisnivåerna i Dreamina, ChatGPT och Gemini kör de nyaste video- och bildmodellerna. Kräver inloggning.
- [x] (rättad 2026-12-23 i webbverkstad: grinden räknar inte gömda etiketter, och tre riktiga fel som låg under dem är rättade på sidan: ingressens klippta sista rad, kartans fot och zoomknappar som inte gick att nå i låga fönster, och nummer som låg på varandra i diagrammet på mobil) `[P3]` Webbverkstads grind faller på X9 i 188 px även på versionen före 2026-12-22: den räknar kartans dolda etiketter (`opacity: 0`) som synliga. Rätta i `gates/check.mjs`.

## Kvotpass 2026-12-23

Test för alla tre: webbverkstad `directions/a/sections/tables-chart.test.mjs [url]`, föll mot den förra versionen live och ger PASS efter.

- [x] `[P2]` Pristabellen i `#start` sorterade fel på Pris: "20 dollar ≈ 210 kr" räknades som 20 och "249 kr" som 249, så Codex stod som dyrast fast Lovable kostar 260 kr. Rättat 2026-12-23 (webbverkstad a740aaa): kronorna jämförs.
- [x] `[P3]` Namnen i benchmarks-diagrammet låg på varandra på surfplattor (fönster cirka 600 till 850 px, till exempel "DeepSeek-V4.1-Flash" över "Muse Ember 1.1"). Rättat 2026-12-23 (webbverkstad a740aaa): diagram under 800 px visar modellernas nummer, som på mobil.
- [x] `[P3]` Utskrift och Spara som PDF gav ljusgrå text på vitt papper och nästan tomma sidor där kartan låg; från mobilen saknades de ihopfällda punkterna i checklistan. Rättat 2026-12-23 (webbverkstad a740aaa): `@media print` med mörk text, utan karta, meny och knappar, listorna hela. PDF från 393 och 1 280 px granskad i Chromium.
- Provat utan fel: 393, 768, 852x393, 1 024 och 1 280 px (inga skriptfel, ingen sidledsscroll).

## Kvotpass 2, 2026-12-23

- [x] `[P2]` Kartan frös sidan när den ritades första gången: webbläsaren väntade på att alla shaders kompilerats. Med 4x CPU och riktigt grafikkort en stoppad period på 3,4 till 3,7 s, i Lighthouse mobil TBT 8,4 till 10 s lokalt. Rättat 2026-12-23 (webbverkstad 6d1acc6): shaders kompileras bredvid sidan (`compileAsync`) och kartan startar när de är klara. Efter: längsta stoppet cirka 1 s, TBT 0,5 till 0,6 s lokalt. `first-frame.test.mjs` (webbverkstad, run-mappen) föll före och ger PASS efter. Live (Lighthouse mobil, median av tre): prestanda 57 till 95, TBT 7,8 s till 0,17 s. Kartan och djuplänken fungerar även i Firefox och WebKit; frysningen är bara mätt i Chrome.
- [x] `[P3]` Kartans etiketter tvingade fram en ny layout per planet och bildruta. Rättat i samma commit: alla mått läses först. Etiketternas rutor är identiska före och efter vid 393, 852x393, 768, 1 280 och 1 920 px.
- [x] `[P3]` `[ready-for-human]` Git-historiken är publik och 69 äldre commits bär Patriks privata mejladress som författare (senare commits använder GitHubs noreply-adress). Att ta bort den kräver omskriven historik. **Avslutad 2026-12-28 enligt Claudes rekommendation, Patrik kan ändra:** historiken skrivs inte om, eftersom det inte går att ångra och adressen redan kan vara kopierad.

## Kvotpass 3, 2026-12-23

Test för de tre första: webbverkstad `directions/a/open-planet.test.mjs [url]`, föll på varje punkt mot den förra versionen och ger PASS efter.

- [x] `[P2]` Med reducerad rörelse visade en direktlänk till en planet (`/ai/#anthropic`) tom rymd bredvid panelen: kameran siktade innan planeterna fått sina platser. Samma orsak gav fel läge för en öppen planet när fönstret bytte bredd (1 920 till 1 100 px: 173 px fel). Rättat 2026-12-23 (webbverkstad 635e59b): planeterna placeras innan siktet räknas.
- [x] `[P2]` Tangentbord med en planet öppen: Tab gick till planetnamn utanför bilden, och kartan gled upp 416 px i sin ram utan att gå tillbaka (352 px vid 393 px bredd). Rättat 2026-12-23 (webbverkstad f661007): ramen klipper i stället för att kunna scrollas, och namnen tas ur tabbordningen medan en planet är öppen. Föregående, Nästa, Tillbaka och piltangenterna når alla planeter.
- [x] `[P3]` Osynliga tabbstopp: pilen "Scrolla vidare" gick att nå fast den var dold, med en planet öppen och under resan. En annan planets namn försvann när man pekade på det i närbilden. Rättat 2026-12-23 (webbverkstad a54440c).
- [x] `[P3]` "Uppgifterna kontrollerade" visade dagen före för besökare väster om Greenwich (New York: 21 december i stället för 22). Rättat 2026-12-23 (webbverkstad d598c2d), provat i `map-keys.test.mjs`.
- [x] `[P3]` En adress med `$&` eller `$$` i `#koll` blev fel i länken till WAVE. Rättat 2026-12-23 (webbverkstad c736ced), provat i `koll-url.test.mjs`.
- [x] `[P3]` Modellkollen skrev priset från models.dev rakt av i GitHub-ärendet, även om det var text. Rättat 2026-12-23: `pick()` tar bara ändliga tal och stoppar på allt annat, så att ett ändrat format syns. Testet föll före; en skarp läsning efter gav 45 modeller, 0 nya, 0 bytt pris.
- [ ] `[P3]` "Spela igen" i `#grilla` döljer sig själv när den trycks, så fokus hamnar på `body`. Nästa Tab fortsätter ändå på rätt ställe (i `#verifiera`, mätt i Chromium), så inget är rättat. Inte provat med skärmläsare.

## Granskning av dagens ändringar (runda 5), 2026-12-23

- [x] `[P2]` Utskrift på stående papper (A4) lade de fyra texterna under kartan på mörka rutor, med mörk text på (kontrast 2,2:1). Kom med utskriftsstilen samma dag; testet blockerade `three.js` och såg därför aldrig kartans stilar. Rättat 2026-12-23 (webbverkstad a9e77d7): rutan tas bort på papper. `sections/tables-chart.test.mjs` skriver nu ut med kartan, föll mot den förra versionen live och ger PASS efter. PDF i A4 granskad före och efter.
- [x] `[P3]` Med en planet öppen: ändrades fönstret (till exempel en telefon som vrids) nere bland de fyra texterna stod planeten fel när man rullade upp igen, 491 px fel i 1 100 px bredd. Fanns även i gårdagens version. Rättat 2026-12-23 (webbverkstad be4c9d8): siktet räknas på planetens plats på kartan. Nytt fall i `open-planet.test.mjs`, föll före och ger PASS efter.

## Uppgiftsknappar på kartan 2026-12-29

- [x] `[P2]` Funktion: kartan svarar på "vem kan göra bilder?". Fem knappar (Koda, Bilder, Video, Röst, Ladda ner) tänder bolagen som har något för uppgiften, med namnet på modellen eller verktyget, och tonar ner resten. Bolag med svar: kod 10, bilder 7, video 4, röst 8, ladda ner 9. Källorna öppnade 2026-12-29 och sparade per svar i `data.json`. Test: webbverkstad `directions/a/lens.test.mjs [url]`, föll mot den förra versionen live och ger PASS efter.
- [x] `[P2]` Svaret stod ibland närmare en annan planet än sin egen, till exempel Codex vid Anthropic i 1 280 px och DeepSeek vid Alibaba i 393 px, så det lästes som grannens. Rättat 2026-12-29 (webbverkstad 03bcef7, `src/main.js`). Mätt i 30 lägen runt varvet, alla fem knapparna: 1 280 px från 110 till 1 av 1 140 svar, 393 px från 128 till 65, 852x393 från 57 till 26, 320 px från 451 till 406 (där saknar 186 svar plats, 176 före). `lens.test.mjs` föll före och ger PASS efter.
- [ ] `[P3]` Resten av punkten ovan: på telefon står omkring 6 % av svaren fortfarande närmast en annan planet, i 320 px omkring 36 %. Där finns inte plats för alla etiketter.
- [x] `[P3]` Linjerna ut till månarna lyste fullt på nedtonade planeter: nedtoningen skrevs över längre ner i samma funktion. Rättat 2026-12-29, samma test föll före och ger PASS efter.
- [ ] `[P3]` `[ready-for-human]` Knapparnas namn och de fem antalsraderna på svenska och engelska är skrivna av Claude. Patrik läser och justerar i webbverkstad `shared/render.js`. Särskilt "Ladda ner": knappen visar vilka som har modeller att ladda ner, den hämtar ingenting.
- [ ] `[P3]` I 320 px bredd och i låga fönster (852x393) saknar ett av svaren plats i vissa lägen (Koda och Ladda ner). I 360x740 gäller det DeepSeek under Ladda ner.
- [ ] `[P3]` `[needs-triage]` Låta planetens storlek visa ett mätt värde, till exempel testpoäng eller kostnad per uppgift ur Benchmarks. Hinder: Microsoft har ingen poäng, och en liten planet kan läsas som ett omdöme om bolaget.
- [ ] `[P3]` `[needs-triage]` Ställa två planeter bredvid varandra och jämföra modeller, verktyg och öppenhet. Kräver två val innan det ger något och blir trångt på telefon.
- [ ] `[P3]` `[needs-triage]` Ett tidsreglage som visar när modellerna kom. Kräver ett släppdatum med källa för omkring 45 modeller.
- [ ] `[P3]` `[needs-triage]` Vrida kartan med fingret på telefon. Avstängt med flit i dag, för att ett svep ska rulla sidan.

## "Bäst i test" på kartan 2026-12-29

- [x] `[P2]` Funktion: kartan svarar på "vem är bäst, och med hur mycket?". Ny första knapp: planeterna flyger ut ur banan till tio rader, bäst överst, med läget i sidled på en rak poängskala och modellens namn bredvid. Microsoft saknar poäng och står sist med "Ingen testpoäng". Poängen står även i panelen och i listan (också utan WebGL), med länk till källan. Gjort 2026-12-29 (webbverkstad cd33fe3): `lineup.test.mjs` föll mot den förra versionen live och ger PASS efter, i 393x852, 360x740, 320x568, 852x393 och 1 280x800.
- [x] `[P2]` Benchmarks läst om 2026-12-29, eftersom poängen ovan annars hade sagt emot diagrammet (index 5.1 den 22 december, 5.1.1 nu). 23 modeller i stället för 21: Kimi K3.2 Flash och Muse Glimmer 1.5 har fått en kostnad. Gemini Neon har gått om Claude Sonnet 5.6, och flera kostnader är ändrade. `benchmarks.test.mjs` och `tables-chart.test.mjs` PASS.
- [x] `[P2]` Nästa, Föregående och piltangenterna i en öppen planet följde banan och inte rangordningen: efter Meta (fyra) kom SpaceXSI (nia). Rättat 2026-12-29 (webbverkstad, `step()` i `src/main.js`): de följer raderna så länge "Bäst i test" är vald. Nytt fall i `lineup.test.mjs`, föll före och ger PASS efter.
- [x] `[P2]` Med webbläsarens textstorlek på 200 % låg namn och poäng på varandra, och i 1 280 px även på rubriken (Firefox, 360, 390 och 1 280 px). Rättat 2026-12-29 (webbverkstad, `layRows()`): namn och poäng på en rad, så stor som raden håller, och raderna börjar under rubriken när den når in över dem. I 1 280 px visas då bara poängen, modellens namn står i panelen. Nytt fall i `text-zoom.test.mjs`, föll före och ger PASS efter. Vid vanlig textstorlek är radhöjderna oförändrade i de 21 storlekarna.
- [ ] `[P3]` I 900x700 px saknar Meta plats för modellens namn på raden (poängen syns, namnet står i panelen).
- [ ] `[P3]` `[ready-for-human]` Knappens namn "Bäst i test" och raden "Bolagets bästa modell. Längre till höger är bättre. Källa: Arena, CC BY 4.0" är skrivna av Claude, på svenska och engelska. Patrik läser och justerar i webbverkstad `shared/render.js`.
- [ ] `[P3]` `[needs-triage]` Gemini 4 Hydrogen (släppt 12 november enligt Artificial Analysis, 51 poäng) finns varken i Googles modellista på sidan eller i diagrammet. Veckokollen ser den inte: models.dev har den inte.
- [ ] `[P3]` `[needs-triage]` Samma uppställning efter kostnad per uppgift. Rörelsen finns nu, men Metas bästa modell saknar kostnad och Microsoft saknar poäng, så det behövs en egen regel för dem.
- [ ] `[P3]` `[needs-triage]` En knapp "Gratis" som visar vad varje bolag låter en använda utan att betala. Gränserna ändras ofta och en del syns bara för inloggade.
- Tidsreglaget och jämförelsen av två planeter kom upp igen, de står under Uppgiftsknappar ovan. Punkten där om planetens storlek som mätvärde: läget i sidled visar nu poängen i stället, med lika stora klot.

## "Spela upp sedan 2024" 2026-12-30

- [x] `[P2]` Funktion: kartan svarar på "vem har lett AI-loppet, och när bytte ledningen?". Knapp i "Bäst i test": uppspelning på omkring 20 sekunder, paus och ett reglage med ett steg per månad, 34 månader. Avstånd till ettan i stället för poäng, eftersom Arenas skala har flyttats. Gjort 2026-12-30 (webbverkstad 9d7f2a8): `directions/a/history.test.mjs` PASS i fem storlekar, svenska och engelska, med och utan rörelse.
- [x] `[P2]` Tryck eller piltangent på reglaget medan månaderna spelades pausade bara: reglaget hoppade tillbaka till månaden som visades. Rättat 2026-12-30 (webbverkstad `src/main.js`): den valda månaden visas. `history.test.mjs` föll före (maj 2024 i stället för november 2024) och ger PASS efter.
- [x] `[P2]` Under uppspelningen hoppade vissa namn bort från sin planet i en bildruta vid varje månadsbyte, som ett flimmer: upp till 96 px i 393 px bredd (Anthropic) och 129 px i 1 280 px (Meta), omkring 40 gånger per uppspelning i 393 px (Chromium och WebKit) och 9 i 1 280 px. Rättat 2026-12-30: etiketten mäts om när texten kortas. Efter: inget namn hamnar bredvid sin planet. Nytt fall i `history.test.mjs`, föll före och ger PASS efter.
- [x] `[P3]` Anthropics modell hette till exempel "claude-opus-4-20250514-thinking-16k" i sju månader, för långt för telefonen, som då inte visade någon modell. Rättat 2026-12-30 (webbverkstad `history.mjs`): "claude-opus-4". `history.test.mjs` föll före och ger PASS efter.
- [ ] `[P3]` `[needs-triage]` Microsoft går från 107 till 283 efter i maj 2026. Det är Arenas data: mai-1-preview försvann från listan och phi-4 blev bolagets bästa. Sidan förklarar det inte.
- [x] `[P3]` Med mycket stor text i 1 280 px (Firefox, 200 %) hamnade etiketter i uppställningen utanför kartans högra kant. Rättat 2026-12-30: sidan med mest plats väljs, och texten hålls inne på kartan.
- [ ] `[P3]` `[ready-for-human]` Knappen "Spela upp sedan 2024", raden om blindröster, "37 efter" och tempot (0,6 s per månad) är Claudes val, på svenska och engelska. Patrik justerar i webbverkstad `shared/render.js` och `BEAT` i `src/main.js`.
- [ ] `[P3]` I 188 px bredd (200 % zoom på telefon) anmärker axe på att diagrammet i Benchmarks rullar i sidled utan att gå att nå med tangentbordet (`#bm-chart`). Fanns före den här ändringen, mätt live 2026-12-30.
- Tidsreglaget för modellernas släppdatum (under Uppgiftsknappar) är en annan sak och står kvar: det här bygger på månadslistor och behöver inga släppdatum.
- Fem idéer kom upp igen `[needs-triage]` och står redan i filen med hinder: bäst på svenska (EuroEval), hämta Arenas siffror automatiskt varje vecka, jämföra två bolag, knappen "Gratis" och uppställning efter kostnad. Nytt om den sista: även på Arenas lista saknar Microsoft värde.

## "Vilken AI passar din uppgift?" 2026-12-29

- [x] `[P2]` Funktion: sidan svarar på "vilken AI ska jag använda till det här?". Nytt första avsnitt `#valj`, länkat från ingressen: åtta uppgifter, tre bolag per svar med länk till verktyget, om ledningen är säker eller för jämn, källa och datum. Fungerar utan JavaScript och utan karta. Gjort 2026-12-29 (webbverkstad b91d7c1): `sections/valj.test.mjs` föll mot den förra versionen och ger PASS efter.
- [x] `[P3]` När man valde en uppgift försvann dess text i cirka 60 ms: texten blev mörk direkt medan den gula bakgrunden tonade in. Rättat 2026-12-29 (webbverkstad `sections/valj.css`): bakgrunden byts direkt. Nytt fall i `sections/valj.test.mjs`, föll före och ger PASS efter.
- [ ] `[P3]` Filterknapparna i Benchmarks har samma övergång (webbverkstad `sections/benchmarks.css` rad 60 och 61). Läst i koden, inte mätt.
- [ ] `[P3]` `[ready-for-human]` Rubriken, de åtta uppgifternas namn, länken "Se vilken AI som passar din uppgift" och texten under svaren är skrivna av Claude. Patrik läser och justerar i webbverkstad `sections/valj.html`, `arena.mjs` (`TASKS`) och `shared/render.js`. Vill du ha en mening om att sidan är byggd av Claude, som själv finns i listorna?
- [x] `[P2]` Siffrorna från Artificial Analysis är bytta mot Arenas öppna dataset (Patriks ja 2026-12-29). "Bäst i test" och Benchmarks visar Arenas lista för agenter, Andra sorters AI bild- och videolistorna. Licens CC BY 4.0, läst på https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset 2026-12-29. Röst och musik har ingen placering längre, Arena har inga sådana listor.
- [ ] `[P3]` `[needs-triage]` Hämta Arenas siffror automatiskt varje vecka, så att `#valj` inte åldras. Kräver ett nytt steg i GitHub Actions.
- [ ] `[P3]` `[needs-triage]` Vilken AI är bäst på just svenska? EuroEval har en svensk topplista, men modeller, datum och villkor är inte kontrollerade.
- Tre idéer kom upp igen och står redan ovan med hinder: ordna planeterna efter kostnad, en knapp "Gratis", och jämföra två bolag sida vid sida.

## Kvotpass 4, 2026-12-23

Varje rättning har ett test i webbverkstad som föll mot den förra versionen och ger PASS efter.

- [x] `[P2]` I engelskt läge gick sidfotens länk Buildapp.se till den svenska startsidan. Rättat 2026-12-23 (webbverkstad 50e43fe): den går till https://buildapp.se/en/, och tillbaka till https://buildapp.se/ på svenska. `map-keys.test.mjs`.
- [x] `[P3]` I engelskt läge var sju namn som bara skärmläsare hör kvar på svenska ("Zooma in", "Scrolla vidare", "Karta"), på en sida märkt som engelsk. Rättat 2026-12-23 (webbverkstad d2d0c79): de följer språkknappen. `map-keys.test.mjs`.
- [x] `[P3]` `integritet.html` skrevs ut med ljusgrå text på vitt papper. Rättat 2026-12-23 (webbverkstad e2e0998): mörk text på papper. PDF i A4 granskad före och efter i Chromium. `sections/tables-chart.test.mjs`.
- [x] `[P3]` Med en planet öppen bytte Alt+pil (webbläsarens Bakåt och Framåt) också planet och adress. Rättat 2026-12-23 (webbverkstad 14318f2): tangenter med Alt, Ctrl eller Cmd lämnas åt webbläsaren. `map-keys.test.mjs`.
- [x] Nytt test `sections/benchmarks.test.mjs` (webbverkstad 75a6d4a): diagrammet och tabellen skrivs för hand var för sig, och testet kräver samma namn, poäng och kostnad i båda (21 modeller lika), och provar filterknapparna, vald rad och sorteringen. Tre avsiktliga fel fällde det.
- Provat utan fel, i Chromium vid 393 px (tryck) och 1 280 px (mus och tangentbord): engelska med planet, lista och tillbaka, adressfältet med en lång svensk adress, hjulet in och ut ur en planet, filter som överlever ett byte av bredd, sortering av webbläsartabellen.

## Samma uppdrag, fyra AI:er 2026-12-30

- [x] `[P2]` Funktion: nytt första avsnitt `#prova`. Sidan sa vilken AI som är bäst bara med siffror, nu går det att se och prova. Bevis: webbverkstads `sections/prova.test.mjs` föll mot den förra livesidan och går igenom efter; axe 0 före val, efter val och med en sida öppen; korten flyttar sig 0 px när namnen kommer; spelen spelade med mus, finger och tangenter.
- [x] `[P2]` Spelen gick inte att starta med tangentbordet: fokus låg på Stäng, så mellanslag och Enter stängde sidan i stället. Och när man väl hade klickat i en öppen sida gjorde Esc ingenting. Rättat 2026-12-30 (webbverkstad `sections/prova.js`, `prova/lank.js`): den öppnade sidan får fokus, och Esc stänger den alltid. Nya fall i `sections/prova.test.mjs`, föll före på alla åtta sidor och ger PASS efter; provat även i WebKit och Firefox.
- [x] `[P3]` Menyraden rymde inte den fjortonde länken i 1 280 px: "Lär dig mer" var avklippt. Rättat 2026-12-30: "Jämför" i stället för "Jämför själv", och tätare mellan 1 100 och 1 400 px. Samma test föll före och ger PASS efter.
- [x] `[P3]` Raden "Du valde Sida B ..." fanns inte för skärmläsare förrän den fick sin text, och en sådan rad läses ofta inte upp. Rättat 2026-12-30: den finns från början, tom. Samma test föll före och ger PASS efter. Inte provat med skärmläsare.
- [ ] `[P3]` I WebKit startar Claudes spel (sida D) först efter Tab till dess knapp, inte direkt på mellanslag. Koden är Claudes egen och ändras inte.
- [ ] `[P3]` `[ready-for-human]` Smak: är valet utan namn roligt, eller för likt quizet som togs bort 2026-10-27? Reserven är samma kort med namnen synliga från början.
- [ ] `[P3]` `[needs-triage]` Sidorna åldras: nästa modell gör dem inaktuella. Datumet står på sidan, omkörning sker för hand (webbverkstads `prova/sources.md`).
- Fyra idéer valdes bort `[needs-triage]` och står redan ovan med hinder: jämföra två bolag på kartan (kräver två val innan det ger något), knappen "Gratis" (gränserna ändras ofta och syns delvis bara för inloggade), bäst på svenska enligt EuroEval (villkor och datum okontrollerade, och ännu en rangordning), och att hämta Arenas siffror varje vecka (märks inte av besökaren).

## Se en sida bli till 2026-12-30

- [x] `[P2]` Funktion: nytt block `#vaxer` i Kom igång, länkat från ingressen. Sidan berättade om vägen från idé till sida men visade aldrig vad man skriver efter det första svaret. Nu trycker besökaren på "Skicka nästa meddelande" och ser en sida växa i fem steg, och kan öppna varje version. Bevis: webbverkstads `sections/vaxer.test.mjs` föll mot den förra livesidan ("no block #vaxer") och ger PASS efter; axe 0 fel i 393 och 1 280 px i steg 1, steg 5 och med en sida öppen; ingressen är inte högre än förut i 188, 320, 360, 393, 852x393 och 1 280 px, på svenska och engelska, och inga fler planetnamn saknas.
- [x] `[P2]` Webbläsarens Bakåt med en sida öppen lämnade besökaren högst upp på kartan, med den öppna sidan kvar över allt. Gällde även `#prova`. På telefon är Bakåt det vanliga sättet att stänga. Rättat 2026-12-30 (webbverkstad `sections/prova.js`): Bakåt stänger sidan och läsaren står kvar på samma ställe; Stäng och Esc lämnar inget extra steg i historiken. Nytt fall i `sections/vaxer.test.mjs`, föll live före och ger PASS efter, provat även i WebKit.
- [x] `[P3]` Esc gjorde ingenting medan den öppnade sidan laddades. Rättat 2026-12-30: ramen får fokus först när sidan i den är klar. Samma test (fördröjd `lank.js`) föll live före och ger PASS efter.
- [x] `[P3]` På långsamt nät visade första trycket på "Skicka nästa meddelande" en tom ruta. Rättat 2026-12-30 (webbverkstad `sections/start.js`): bild två hämtas direkt efter bild ett, resten vid första trycket. Slow 4G i 393 px: bild två syns inom 30 ms, bild tre kan dröja omkring en halv sekund om man trycker fort. Samma test föll live före och ger PASS efter.
- [ ] `[P3]` `[ready-for-human]` Smak: exemplet (en påhittad loppis), rubriken, de fem meddelandena, raderna under dem och ingressens tre länkar är skrivna av Claude, och exemplet är byggt av Claude. Meddelanden och rader ligger i webbverkstads `prova/vaxer.json`; ett nytt exempel kräver fem nya körningar.
- [ ] `[P3]` `[needs-triage]` En knapp vid de fyra idéerna i Kom igång som öppnar Lovable med texten ifylld. Hinder: lyfter fram ett enskilt bolag, syns först när en idé är utfälld, och länkformatet är inte provat.
- [ ] `[P3]` `[needs-triage]` Bygga klart exemplet i Grilla (samåkning till bortamatcher), så att planen får en färdig sida. Hinder: visar bara slutet, och idén kräver egentligen databas och mejl.
- Två idéer till valdes bort `[needs-triage]` och står redan ovan med hinder: knappen "Gratis" på kartan och att jämföra två bolag sida vid sida.
