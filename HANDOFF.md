---
schemaVersion: 1
status: active
currentGoal: Hålla solsystemssidan på buildapp.se/ai aktuell
nextAction: Ändra sidan i webbverkstad runs/ai-solsystem, bygg, kör contrast.test.js och csp.test.js, kopiera hit
blockers: []
reviewedAt: 2026-12-23
---

# Handoff: AI-resurssidan

**2026-12-23, kvotpass 2 (Claude, grenen `kvot2/2026-12-23`, webbverkstad `kvot2-ai/2026-12-23`: 6d1acc6).** Av de åtta godkända förslagen var sju redan byggda; det åttonde, veckokollen av modeller och priser, är byggt och provat i Actions (CONTEXT "Modellkollen", BACKLOG). Kartans första bild fryser inte längre sidan; kopierat hit: `index.html`, `app.js`. Körda före push: alla sidtester i webbverkstad, `npm test` 85 gröna, grinden PASS, `csp.test.js`, `contrast.test.js`. Live efter 5d2063c: `index.html` och `app.js` identiska med repot, sju sidtester PASS mot https://buildapp.se/ai/. Klart. Inte provat: riktig telefon. Search Console svarade inte (verktyget hängde), SSL Labs kräver en registrerad adress: de raderna är inte mätta om.

**2026-12-23, kvotpass (Claude, grenen `kvot/2026-12-23`, webbverkstad `kvot-ai/2026-12-23`: a740aaa).** BACKLOG-punkten om X9 var redan rättad; kontrollerad: åtta X9-test gröna och grinden PASS på sidan. Tre nya fel rättade i källan och kopierade hit (`index.html`, `sections/benchmarks.js`, `sections/start.js`): prissorteringen i Kom igång, namn på varandra i diagrammet på surfplatta, oläslig utskrift (BACKLOG). Kört: `csp.test.js`, `contrast.test.js`, `contrast-math.test.js` 8/8, webbverkstads `npm test` 68 gröna och 15 sidtester. Inte provat: riktig telefon, utskrift i Safari och Firefox. `integritet.html` har ingen egen utskriftsstil.

**2026-12-23, låga fönster och mobil (Claude, webbverkstad `kvot/2026-12-23`: 25a42c5).** Kopierat hit: `index.html`, `app.js`, `sections/benchmarks.js`. Zoomknapparna och tipset under kartan går att nå på en liggande telefon och vid 200 % zoom, ingressen klipps inte, numren i benchmarks-diagrammet ligger inte på varandra på mobil. `csp.test.js`, `contrast.test.js`, `contrast-math.test.js` 8/8 och nio sidtester gröna före push. Inte provat: riktig telefon.

**2026-12-22, faktagranskning (Claude, main, webbverkstad `ai-fakta/2026-12-22`).** En agent granskade hela sidan mot förstahandskällor (182 länkar, inga döda). Rättat: alla nivåer i benchmarks plus Mistral 5 Nano och Large 4, ChatGPT Plus 249 kr, Mistrals API (EU mot tillägg), DeepSeeks ägare, Replit och GitHub, Add README, `.env`, grill me, r/SideProject. Nytt `main` runt innehållet. Ny `og.png`. Live-sidan provad i WebKit 1280 px och iPhone 14-storlek utan fel. Inte kontrollerat: knappnamn i inloggade lägen, riktig telefon.

**2026-12-22, Datorn och siffrorna (Claude, main, webbverkstad `ai-dator/2026-12-22`: d632847).** Patrik: gör skärmen, lådan och molnet mycket snyggare och uppdatera alla siffror. Kopierat hit: `index.html`, `app.js`, `three.js`, `koll.md`, `sections/datorn.*`, `sections/benchmarks.*`. Ny 3D-scen där en vald del öppnar sig, benchmarks från Artificial Analysis v5.1, modeller, priser och länkar för alla bolag kontrollerade 2026-12-22. Alla sidtester, `csp.test.js` och `contrast.test.js` gröna, axe 0 fel vid 390 och 1280 px. Inte provat: riktig telefon, Safari.

**2026-12-22, resan genom mitten (Claude, main, webbverkstad `epic-ai/2026-12-22`).** Patrik bad om en sida som visar vad en ny modell kan göra. Byggt i källan och kopierat hit (`index.html`, `app.js`, `three.js`, `integritet.html`): "Din idé" som punktmoln i kartans mitt (textfältet "Vad vill du bygga?" togs bort samma dag, Patrik), resan genom idé, kod, sida och jordklot när man scrollar, nya planetytor och ringar, raden "Byggd av Claude Opus 5.6". Anthropics modeller uppdaterade till Opus 5.6, Sonnet 5.6 och Fable 5.2 (platform.claude.com, 2026-12-22); listan kallas inte längre "bäst först" eftersom de nya saknar kontrollerad testpoäng. Övriga bolag är fortfarande kontrollerade 2026-10-27. Tangentbord, djuplänkar, CLS, reflow, textzoom, minne och axe (0 fel vid 390 och 1280 px) kontrollerade lokalt. Webbverkstads grind ger X9 (överlappande etiketter i 188 px) både på den här och på förra versionen, se BACKLOG. Live efter 96c3e1f: de fyra filerna identiska med repot, `dive`, `first-paint`, `deep-link`, `map-keys`, `no-three`, `reflow` och `tools-tap` PASS mot https://buildapp.se/ai/. Klart.

**2026-12-22, avsnitten under kartan (Claude, main, webbverkstad `epic-ai-2/2026-12-22`).** Patrik: gå igenom resten av sidan och gör den bättre. Kopierat hit: `index.html`, `app.js`, `sections/*`. Menyraden följer med och markerar avsnittet, rubrik och ingress bredvid varandra på datorn, checklistan och länklistan ihopfällda på mobilen, KB-Whisper på egen rad, MCP-listan hel, benchmarks-förklaringen bakom "Så är diagrammet gjort", 42 "På engelska" borttagna. Kortet "Bara frågor?" i Kom igång togs bort (samma sak står i ingressen). Alla sidtester, `csp.test.js`, kontrasttesterna och axe (390 och 1 280 px) körda.

**2026-12-09, nattpass 14 (Claude, grenen `natt14/2026-12-09`, worktree `C:/dev/_wt/ai-1209h`, webbverkstad `natt14-ai/2026-12-09` i `C:/dev/_wt/webbverkstad-ai-1209h`: a734a52).** BACKLOG hade inga agentpunkter (alla öppna är `ready-for-human` eller `needs-info`). Tomma lägen och fellägen headless i Chromium vid 390 och 1440 px: offline efter laddningen, varje skript avbrutet som vid nätfel, ogiltig och extrem inmatning i `#koll`, konstiga adresser efter `#`. Två fynd rättade i källan och kopierade hit (`index.html`, `sections/grilla.js`, `sections/koll.js`): adressfältet fyllde i testen med sådant som inte är adresser och sa inget om fel inmatning, och döda Kopiera-knappar när `grilla.js` inte kom fram (BACKLOG). Kört: `csp.test.js`, `contrast.test.js`, `contrast-math.test.js` 8/8, webbverkstads `npm test` 29 gröna, grinden PASS på `index.html` och `integritet.html`, `koll-url` och `first-paint` (båda föll före), `fold-prompts`, `deep-link`, `no-three`, `reflow`, `map-keys`, `koll-md`, `start-pick`, `tools-tap` PASS mot en lokal kopia under `/ai/`. Ledtrådens text väntar på Patriks läsning (BACKLOG). Live efter 31ead67 (GitHub Pages byggd, läsande): `index.html`, `sections/grilla.js` och `sections/koll.js` identiska med repot, `koll-url`, `first-paint` och `fold-prompts` PASS mot https://buildapp.se/ai/. Klart. Skript i `%TEMP%/aifabriken-lanes/natt14-ai/`.

**2026-12-09, nattpass 10 (Claude, grenen `natt10/2026-12-09`, worktree `C:/dev/_wt/ai-1209d`, webbverkstad `natt10-ai/2026-12-09`: cb2f6a3).** BACKLOG hade inga agentpunkter (alla öppna är `ready-for-human` eller `needs-info`). Genomgång headless i flöden tidigare pass inte täckte: Firefox vid 360, 390 och 1440 px, 200 % textstorlek (Firefox med standardtypsnittet 32 px) och tangentbord i Firefox. Fynd: vid 200 % text blev sidan 477 px bred av webbläsartabellen och trappan i `#verifiera`, rättat i källan och kopierat `index.html` och `sections/verifiera.css` (BACKLOG). Kört: `csp.test.js`, `contrast.test.js`, `contrast-math.test.js` 8/8, webbverkstads `npm test` 29 gröna, grinden PASS, `text-zoom` (föll före), `reflow`, `first-paint`, `no-three`, `deep-link`, `map-keys`, `tools-tap` PASS mot en lokal kopia under `/ai/`. Live efter ac30684 (GitHub Pages byggd, läsande): `index.html` och `sections/verifiera.css` identiska med repot, `text-zoom` och `reflow` PASS mot https://buildapp.se/ai/. Klart. Skript i `%TEMP%/aifabriken-lanes/natt10-ai/`. Obs för nästa pass: port 9311 har en annan sessions server på 127.0.0.1, så `localhost:9311` kan svara med fel sida; kontrollera porten med `netstat` först.

**2026-12-09, nattpass 8 (Claude, grenen `natt8/2026-12-09`, webbverkstad `natt8-ai/2026-12-09`: 3d3980c).** BACKLOG hade inga agentpunkter (alla öppna är `ready-for-human` eller `needs-info`). Genomgång headless i Chromium och WebKit vid 360, 390 och 1440 px: hela sidan utan skriptfel eller sidledsscroll, alla tio planeter stegade med pil i båda motorerna, English med listan öppen och med reducerad rörelse, benchmarks-filter, val och sortering i WebKit. Webbverkstads sidtester körda i WebKit: `deep-link`, `koll-url`, `map-keys`, `no-three`, `reflow`, `resize-flight`, `start-pick` PASS (`first-paint` och `fold-prompts` kräver Chromium: CDP och urklippsbehörighet; `datorn` utan WebGL behöver Chromiums flaggor). Fynd: verktygslänkarna i panelen och listan hade 20 px tryckyta, rättat i källan och kopierat `index.html` (BACKLOG). Kört: `csp.test.js`, `contrast.test.js`, `contrast-math.test.js` 8/8, webbverkstads `npm test` 29 gröna, grinden PASS, `tools-tap` (föll före), `deep-link`, `map-keys`, `no-three`, `reflow`, `first-paint` PASS mot en lokal kopia under `/ai/`. Live efter 493942b (GitHub Pages byggd, läsande): `index.html` identisk med repot, `tools-tap` och `first-paint` PASS mot https://buildapp.se/ai/. Klart. Skript i `%TEMP%/aifabriken-lanes/natt8-ai/`.

**2026-12-08, nattpass 6 (Claude, grenen `natt6/2026-12-08`, webbverkstad `natt6-ai/2026-12-08`: b07ba54).** BACKLOG hade inga agentpunkter (alla öppna är `ready-for-human` eller `needs-info`). Genomgång headless: alla 15 ankarlänkar landar på avsnittet vid 390 och 1440 px (efter mjuk scroll), 249 externa länkar (inga döda: 400, 403 och 429 är robotskydd, sju kontrollerade i Chrome), siffror och tankstreck i synlig text enligt svensk standard. Fynd: utan JS tolv döda Kopiera-knappar, rättat i källan och kopierat `index.html` (BACKLOG). Kört: `csp.test.js`, `contrast.test.js`, `contrast-math.test.js` 8/8, webbverkstads `npm test` 29 gröna, grinden PASS, `first-paint` (föll före), `fold-prompts`, `koll-md`, `deep-link`, `no-three`, `reflow`, `map-keys` PASS mot en lokal kopia under `/ai/`. Live efter 32d72b1 (GitHub Pages byggd, läsande): `index.html` identisk med repot, `first-paint` och `fold-prompts` PASS mot https://buildapp.se/ai/. Klart. Skript i `%TEMP%/aifabriken-lanes/natt6-ai/`.

**2026-12-08, nattpass (Claude, grenen `natt2/2026-12-08`, webbverkstad `natt2-ai/2026-12-08`: ad9c4f0, 99f2b37).** BACKLOG hade en agentpunkt kvar, hoppet vid 390 px, och webbverkstads BACKLOG en om ogiltig HTML på sidan; båda rättade i källan och kopierade hit (`index.html`, `sections/grilla.css`). (1) Live hoppade sidan mer än BACKLOG sa: CLS 0,189 när kartan kom efter 8,9 s på Slow 4G med 4x CPU. Nu håller CSS kartans plats från första målningen, med `no-app` som reserv om `app.js` aldrig kör (CONTEXT); lokalt 0,004. `first-paint.test.mjs` föll live och ger PASS lokalt. Under laddningen ser en långsam telefon rubriken över tom rymd i stället för listan. (2) html-validate 2 fel till 0. Kört före push: `csp.test.js` (ny hash för sidfotens skript), `contrast.test.js`, `contrast-math.test.js` 8/8, webbverkstads `npm test` 29 gröna, grinden PASS, `deep-link`, `map-keys`, `no-three`, `reflow`, `resize-flight`, `start-pick`, `koll-url`, `fold-prompts`, `datorn` och `koll-md` PASS mot en lokal kopia under `/ai/`. Live efter 0f2bf81 (GitHub Pages byggd, läsande): `index.html` och `sections/grilla.css` identiska med repot, `first-paint`, `no-three`, `deep-link`, `map-keys`, `reflow` och `fold-prompts` PASS mot https://buildapp.se/ai/. Klart. Skript i `%TEMP%/aifabriken-lanes/natt2-ai/`.

**2026-12-03, fyra godkända förslag (Claude, grenen `ja/2026-12-03`, webbverkstad `ja-ai/2026-12-03`: e146814, 006bed1, c745ddd, 4ff1b40, b87efb6; klart).** Fyra av de fem förslag Patrik godkände 2026-12-02, byggda i källan och kopierade hit (`index.html`, `koll.md`, `sections/koll.css`, `sections/koll.js`, `sections/start.css`), en commit per förslag: adressfält i `#koll` som fyller i åtta test (ee8c11d), checklistan som `koll.md` med prompten pekande dit (a8b7760), fyra projektidéer med startprompt under steg 1 (5d4f768, 210460f), nytt avsnitt `#strul` "När det strular" efter Hosting (73638db). Det femte, veckovis modell- och priskoll via GitHub Action (8fae7d87e601e662), är parkerat: det kräver en API-nyckel som hemlighet (BACKLOG). Före push: `contrast.test.js`, `contrast-math.test.js` 8/8 och `csp.test.js` OK (inget inline-skript ändrat; `koll.js` är en egen fil), webbverkstads `npm test` 29 gröna, grinden PASS på `index.html`, nio sidtester gröna lokalt (`datorn.test.mjs` inte kört). Live efter 210460f (läsande, Chromium mot https://buildapp.se/ai/): `koll-url`, `fold-prompts`, `koll-md`, `deep-link`, `start-pick`, `reflow`, `no-three` och `map-keys` PASS, 1440 och 390 px utan konsolfel eller sidledsscroll, de fem filerna live identiska med repot, `koll.md` svarar 200 som `text/markdown`. Egna val: `strul` fick ingen egen CSS-fil (delar `.fold` och `.prompt` i `start.css` med idéerna), idéerna ligger som ett block under stegen med länk från steg 1, och steg 1 nämner "en frågesport" i stället för "ett spel". Tre testlänkar (securityheaders.com, W3C-validatorn, W3C:s länkkontroll) fylls inte i eftersom formaten inte gick att prova headless (BACKLOG). `integritet.html` är orörd: fältet sparar inget och skickar inget, men sidan säger "inga formulär", vilket Patrik får väga mot ett adressfält. Texterna väntar på Patriks läsning (BACKLOG). Skript i `%TEMP%/aifabriken-lanes/ja-ai/`.

**2026-12-02, tre godkända förslag (Claude, grenen `feat/2026-12-02`, webbverkstad `feat-ai/2026-12-02`: 5cc020e, d2948d7, 3263142; klart).** De tre förslagen med `ja` för buildapp-se/ai i elwyn-dash `docs/proposals.json`, byggda i källan och kopierade hit (`index.html`, `app.js`, `sections/start.css`), en commit var: direktlänk till planet (7ea0daf), innehållsmeny under kartan (02f504c), tre frågor i Kom igång (bbc475c). Förslaget med `nej` (hårdvarukoll, CanIRun.ai) och de sju obesvarade är inte byggda och finns inte i koden. Före push: `contrast.test.js`, `contrast-math.test.js` 8/8 och `csp.test.js` OK (inget inline-skript ändrat, samma hash), webbverkstads `npm test` 22 gröna och grinden PASS på `index.html`. Live efter bbc475c (läsande, Chromium mot https://buildapp.se/ai/): `deep-link`, `start-pick`, `map-keys`, `no-three`, `reflow` och `resize-flight` PASS, menyn och frågorna kontrollerade vid 1440 och 390 px utan konsolfel, de tre filerna live identiska med repot. Lokalt även WebKit (`deep-link`, `start-pick`) och Firefox (`start-pick`). Texten i frågorna och förslaget är skriven av Claude ur sidans egna formuleringar och väntar på Patriks läsning (BACKLOG). Skript i `%TEMP%/aifabriken-lanes/feat-ai/`.

**2026-11-25, scenariojakt (Claude, grenen `wv-scen/2026-11-25`, webbverkstad 12470ac, 2d35676, b4846bd).** Bara `app.js` kopierad. Kartan landar nu rätt när fönstret byter storlek mitt i en flygning (start, tillbaka från planet), och en öppen planet får rätt brännvidd efter breddbyte (för stor efter bred till smal förut). MAI-Voice-källan i datan pekar på `mai-voice-2/`. `csp.test.js` och `contrast.test.js` OK, webbverkstads `resize-flight`, `no-three` och `map-keys` gröna mot den här kopian.

**2026-11-25, scenariojakt (Claude, grenen `p3/2026-11-25`, webbverkstad `p3-ai/2026-11-25`, klart).** Sex scenarier i Playwright mot en lokal kopia: bredd ändras mitt i flödet, avsnittsskript och typsnitt som inte laddas, en flik som används igen (engelska, integritet och tillbaka, dold flik, anrop efter laddning), ny HTML med gamla skript efter en driftsättning (fyra tidigare driftsättningar), storleksbyte under flygningen, och 188 till 320 px. Rättat: sidan blev 316 px bred under 316 px (webbverkstad 65966cf, `reflow.test.mjs`), kopierat `index.html`, `sections/benchmarks.css`, `sections/verifiera.css`. Storleksbytet under flygningen hittades också här men rättades av sessionen ovan (2223b54). Efter driftsättningen föll `reflow.test.mjs` live: Cloudflare svarade `sections/*.css` med förra versionen (`HIT`, `max-age=14400`), så ny HTML körde gamla stilar. Rättat samma pass: bygget sätter `?v=<innehållshash>` på lokala `.js`/`.css` (webbverkstad 8d119c1), kopierat `index.html`. Live efter 77a0d6e (läsande): `reflow`, `map-keys`, `no-three` och `resize-flight` PASS på buildapp.se/ai, inga skriptfel vid 390 och 1440 px, alla 17 `?v=`-adresser svarar 200. Grindens X3 på förladdade typsnitt rättad i webbverkstad 5716939. Skripten ligger i `%TEMP%/aifabriken-lanes/p3-ai/` (s1 till s7); regressionstesten i webbverkstads run-mapp.

**2026-11-25, fart, tillgänglighet och metadata (Claude, grenen `speed/2026-11-25`, webbverkstad `speed-ai/2026-11-25`, klart).** Båda sidorna mätta live vid 390 px (4x CPU, Slow 4G) och 1440 px, före och efter. index: LCP 1,0 s (`.lede`) vid 390 och 0,22 s (h1) vid 1440, 318 KB överfört i 33 anrop (`three.js` 155 KB gzip störst), 0 renderblockerande, oförändrat. integritet: CLS 0,24 till 0 vid 390 px med preload av typsnitten (LCP 0,78 till 1,13 s), rubrik och lång länk flödar om vid 320 och 188 px. axe 4.14.0: 0 fel på båda sidorna i båda bredderna (ett kontrastfel i grilla-chatten var mitt i inladdningsanimationen och försvann efter 8 s). Metadata komplett på båda: unik title och description, `lang=sv`, canonical, `og:image` 1200x630, favicon; ingen PWA, alltså inget manifest. Kvar: grinden X3 på `file://` och listans hopp på index (BACKLOG).

**2026-11-24, buggjakt 2 (Claude, grenen `hunt2/2026-11-24`, klart).** Gått igenom det första jakten inte rörde: `integritet.html`, alla 241 externa länkar (inga döda på sidan), 404, text och siffror, blockerade skript och typsnitt. Rättat i webbverkstad och kopierat hit (`index.html`, `integritet.html`, `app.js`, `three.js`, `sections/datorn.js`): blockerad `three.js` faller nu tillbaka till listan utan skriptfel, integritet säger 2.9, `dateModified` 2026-11-24. `contrast.test.js` och `csp.test.js` OK.

**2026-11-24, buggjakt (Claude, grenen `hunt/2026-11-24`, klart).** Sidan genomgången i Playwright vid 390 och 1440 px: karta, panel, föregående/nästa, Esc, English, lista, tabb genom hela sidan (alla stopp har fokusring), ankarlänkar, hash vid omladdning, kopieringsknapp utan urklippsbehörighet, blockerad `three.js`. 0 konsolfel, ingen horisontell scroll. Två fel rättade i källan (webbverkstad 1f81f47) och kopierade hit (`index.html`, `app.js`, `sections/datorn.js`): kartans tangenter lyssnade på hela sidan (pil i benchmarks bytte planet, Esc i Datorn drog fokus till kartan) och English satte `lang=en` på de svenska avsnitten. Regressionstest `node C:/dev/webbverkstad/runs/ai-solsystem/directions/a/map-keys.test.mjs <url>`. Bygget lägger nu `"use strict";` först i `app.js` och `datorn.js` (esbuild läser webbverkstads nya `tsconfig.json`); källorna är ES-moduler och redan strikta. Öppet: blockerad `three.js` (BACKLOG).

**2026-11-24, djuppass (Claude, batch 3, grenen `deep/2026-11-24`, klart).** BACKLOG hade inga öppna punkter. Mutationstest hoppat över: enda testbara källfilen `contrast.js` står redan på 97,50 % med två ekvivalenta överlevande, sidans skript byggs i webbverkstad. UX-audit (ux-checks `--interact` mot lokal kopia, index och integritet, 390 px): 6 av 7 pass (Zeigarnik utan textfält), Fitts warn. Rättat i källan webbverkstad `runs/ai-solsystem` (f6adce4) och kopierat hit: `min-width: 44px` på `.t-sort`, `#benchmarks .bm-links a`, `#verktyg li > a`, `min-height: 44px` på `#hosting .h-guides a`. Kvar medvetet: `.v-star` 28 px bred och löptextlänkar (BACKLOG). Granskning per lag, skärmbilder 390 och 1440 px: Jakob ok (rubrik, lista/English överst, ankarlänkar med mjuk scroll), Serial Position ok (start först, lär dig mer sist), Goal-Gradient ok (numrerade steg i start och verifiera), Peak-End ok (koll före publicering avslutar flödet), Active User ok (kartan säger "Tryck på en planet"), Tesler ok, Doherty ok (inga långa åtgärder), Proximity/Similarity ok (samma kort och tabellstil i alla avsnitt), Cognitive Load ok, Miller ok. Ingen horisontell scroll i 390 eller 1440. Tester gröna (contrast, contrast-math 8/8, csp). Gaten `check.mjs` når timeout i `waitForMotionEnd`, även på oförändrad sida (BACKLOG). OWASP-raden i CONTEXT kompletterad: meta-CSP:n finns live på båda sidorna.

**2026-11-05, PR #1 överförd till webbverkstad** (webbverkstad 4a51ec7). CSP-hasharna, `nav`, `role="region"` och `.v-star` finns nu i källan `runs/ai-solsystem`; ett nytt bygge ger samma filer som main här (index.html, integritet.html och verifiera.css är identiska git-blobbar). PR #2 rörde bara testerna här och behövde ingen överföring. `csp.test.js` räknar hashen på filen som den ligger på disk: i en Windows-checkout med `core.autocrlf=true` får filen CRLF och testet fäller, fast den serverade sidan (LF) är rätt.

**2026-11-04, förbättringsrunda (Claude, PR #1, grenen `claude/forbattringar-2026-11-04`, inte mergad).** Ändrat direkt i den byggda sidan eftersom webbverkstad inte fanns i sessionen: **måste föras över till webbverkstad `runs/ai-solsystem`** före nästa kopiering, annars skrivs det över. (1) axe: MCP-asterisken `.v-star` i `sections/verifiera.css` minst 28 x 44 px (var 18 px bred), Tillbaka-länken i `integritet.html` i en `nav`, `role="region"` på de tre fokuserbara promptrutorna `#g/v/k-prompt-text`. axe 0 fel på båda sidorna i 390 och 1280 px (före 1 + 1). (2) Meta-CSP med `script-src` och sha256-hash för inline-skriptet på båda sidorna, ny `csp.test.js`; verifierat i Chromium utan CSP-överträdelser eller konsolfel, med simulerad Cloudflare-beacon. `og.png` kontrollerad: redan aktuell (sidans rubrik, samma fil som live). Ej gjort: JSON-LD `dateModified` står kvar på 2026-10-28 trots avsnitten 2026-11-01 (ändras i webbverkstad).
**2026-11-04, mutationstest (Claude, PR #2, grenen `claude/mutation-2026-11-04`, inte mergad).** Audit-kolumnen Mutation med Stryker 10.1.1. Kontrastformlerna flyttade oförändrade ur `contrast.test.js` till `contrast.js`, nya `contrast-math.test.js` (8 tester med WCAG:s referensvärden), `parse` kräver nu att hela färgvärdet matchar. Poäng 64,47 % före, 97,50 % efter; de två överlevande är ekvivalenta. Sidans skript är UI och testades inte. **Ska porteras till webbverkstad** (Codex äger den). Krockar i `HANDOFF.md` och `CONTEXT.md` med PR #1, som också lägger till poster överst.

**2026-11-01, Hosting och Verktyg** (Patrik). Två nya avsnitt från webbverkstad: `hosting` efter `datorn` (Cloudflare, Vercel, GitHub Pages, MCP-tipset och Ctrl+A-tipset) och `verktyg` före `lar` (skills, plugins och MCP). Samma dag: raden "Tjäna pengar" borttagen på Patriks begäran, Supabase tillagt som fjärde kort. Pausen vid inaktivitet gäller Supabase, inte Vercel. Alla installationskommandon borttagna till förmån för länkar, gruppen "Annat som många kör" borttagen (Context7 flyttad till MCP eftersom den används), Anders Bjarby och Veckans AI under `lar`, `og.png` med nya ikonen. Delningstjänster kan visa gamla bilden tills deras cache går ut. Kopierat `index.html`, `og.png`, `og.source.html`, `sections/hosting.css`, `sections/verktyg.css`. Inga nya anrop eller lagring, så `integritet.html` är oförändrad. Installationssiffrorna är från 2026-10-16 och priserna från 2026-11-01. Källor: webbverkstad `sections/hosting-verktyg.sources.md`.

**2026-10-28, småändringar efter Patriks genomläsning** (webbverkstad 8a2e06b till 2055fc4; kopierat `index.html`, `app.js`, `sections/grilla.js`, `sections/verifiera.css`, `sections/benchmarks.css`). Grilla-chatten spelas upp en gång när den scrollas in. Ny ordning: start, github, grilla, verifiera, koll, andra, datorn, benchmarks, lar. MCP-fotnot i verifiera. "Visa/Dölj" på nypa salt-rutan. Scrollpil under kartan, mjuk scroll för ankarlänkar. Grill me-länken till repots startsida. Varning vid "Public" i GitHub-guiden, `.env`/`.gitignore` i hemlighetspunkten. Varje steg: gate PASS, `contrast.test.js` OK, live verifierat med curl.

**2026-10-28, Microsoft tionde planeten** (Patrik: "Microsoft saknas, med Copilot etc."). Webbverkstad 078370a; kopierat `index.html` och `app.js`. Modeller MAI-Thinking-1, MAI-Code-1.1-Flash, MAI-Image-2.6, MAI-Voice-2.1, Phi-4 (inte rangordnade: ingen Microsoftmodell i Artificial Analysis Intelligence Index, därför ingen benchmarkrad). Månar Copilot, Microsoft 365 Copilot, GitHub Copilot, VS Code, Microsoft Foundry. Gate PASS, `contrast.test.js` OK, lokalt alla anrop 200 och 0 konsolfel.

**2026-10-27, ny sida live: "Från idé till publicerad sida".** Den gamla byggordningssidan ersatt av solsystemssidan från webbverkstad `runs/ai-solsystem` (riktning `a`). Kopierat: `index.html`, `app.js`, `three.js`, ikoner, `og.png`, `og.source.html`, `integritet.html` (version 3.0, ingen lagring), `fonts/`, och de avsnittsfiler `index.html` refererar under `sections/`. `logo.png` borttagen (inget refererade den, inte heller buildapp-se.github.io eller terminal). `quiz-data.js` kvar för spelet. `contrast.test.js` omskriven: läser `:root` ur `index.html` och testar den mörka paletten i stället för den gamla ljusa. Lokalt verifierat: alla anrop 200, 0 konsolfel, kartan och Datorn-scenen ritas, integritet öppnas och länkar tillbaka, sidfotens mejl `kontakt@buildapp.se`. Gate `check.mjs` PASS. Avsnitten nedan om kartan med elva stationer, röstning och kontaktadress gäller den gamla sidan.

**2026-10-27, quizet borttaget** på Patriks begäran: `quiz.html` raderad, länkarna i toppfält och sidfot borta, `integritet.html` version 2.9 (bara `lang` och `view` kvar, ändringsstycke om de gamla quiznycklarna). `quiz-data.js` ligger kvar eftersom spelet `buildapp.se/terminal/` läser den till bossfrågan.

**2026-10-17, spelet `./terminal` flyttat** till eget repo `buildapp-se/terminal` (`C:\dev\terminal`, live på `buildapp.se/terminal/`) med historiken kvar; dess handoff och backlog ligger där. Den gamla adressen `terminal.html` är borttagen (ingen länkade till den).

**2026-10-16, `quiz.html`.** Fristående quiz på `buildapp.se/ai/quiz.html`: fyra quiz plus blandat läge, förklaring per felsvar, ordkort med 60 tekniska ord i grupper (20 per runda), svårighetsreglage, klarade ord och resultat per quiz i `localStorage` (`quiz-mastered`, `quiz-results`, båda redovisade i `integritet.html`). Egen favicon och logo. Sista commit `0ecbfdb`; live verifierat 2026-10-17 (200). Struktur i `CONTEXT.md`.

**2026-10-06, nattbatch på grenen `batch/2026-10-06` (mergad till `main` och deployad 2026-10-07 på Patriks order).** Två P3 från granskningen: font-länken tappar nu `as` när `rel` byts till `stylesheet` (html-validate `attribute-misuse` 0 på renderad DOM), och kortens 25 dekorativa pilar är `aria-hidden` efter en kontrastgenomgång av all synlig text (sv/en, kort/lista, 390 och 1280 px, 0 under gränsen). Externa länkar: 60 av 62 svarar 200, två svarar 403 på skript. Kvar för Patrik: ny kontaktadress (finns i `index.html` rad 187 och JS i botten, samt fyra ställen i `integritet.html`) och vilka resurser som ska in i listan.

**2026-09-24, tryckytor (UX-audit från aifabriken).** Filterknapparna (27 px), vy-växlaren (26 px) och SV/EN (22 px) har nu `min-height` 44 px (växlarna även `min-width`). Lokalt kvar bara två inline-länkar i sidfoten som warn (luft runt, klarar WCAG). Filterrad och sidhuvud granskade i skärmbild. axe gav först ett kontrastfel som visade sig vara en inladdningsanimation; efter att animationerna fått köra klart: 0 fel.

## Läget

Sidan är live på `buildapp.se/ai/`: solsystemskartan över AI-bolagen och avsnitten
under den. Källan är webbverkstad `runs/ai-solsystem`; arkitektur och
driftsättning står i `CONTEXT.md`, design i `directions/a/DESIGN.md` där.

## Recent work

**2026-08-27, kväll: Cloudflare Web Analytics på zonen, policy version 2.1.**

- Katalogens Cloudflare-zon injicerar nu `beacon.min.js` i all HTML under
  `buildapp.se`, alltså även här. Sidan gör därmed ett nätverksanrop till
  `static.cloudflareinsights.com` utöver Google Fonts; påståendet "noll
  nätverksanrop" nedan gäller sidans egen kod, inte zonen.
- `integritet.html` sv + en uppdaterad: ny punkt om Web Analytics, rättslig grund
  besöksstatistik, cookieavsnittet omskrivet. Inställningen styrs från
  buildapp-se-repots dashboard, inte härifrån.

**2026-08-27: sidan är nu helt statisk, plus integritetspolicy.**

- **Borttaget:** röstningen (`▲ 0 ▼`), avbockningen, framstegsräknaren,
  förslagsformuläret och den dolda modereringspanelen. De användes inte, alla
  röstetal stod på 0.
- **Fynd på vägen:** `api.orgutveckling.se/suggestions` svarar **302** och
  redirectar till Cloudflare Access. Workern ligger bakom Access, så förslagen
  kunde inte laddas för vanliga besökare ändå. Det felet fanns före den här
  ändringen.
- Sidan gör nu **noll nätverksanrop** utöver Google Fonts. `localStorage` har bara
  `lang` och `view` kvar. Verifierat i webbläsare: 25 kort, 0 röstgrupper, 0
  kryssrutor, 0 dialoger, filter och listvy intakta, inga konsolfel.
- Den automatiska befordran av förslag vid fler än 10 röster föll med röstningen.
  Godkända förslag måste flyttas in i listan för hand.
- Ny `integritet.html` i sidans kortdesign, svenska och engelska med samma
  `lang`-nyckel som listsidan. Version 2.0 säger uttryckligen att röstningen och
  förslagen togs bort, eftersom 1.0 beskrev behandling som inte längre finns.
- Sidfotslänk tillagd i `index.html`.
- `contrast.test.js` grönt.
- **`og.png` omgjord i samma pass.** Den visade röstpil, bock och kickern
  "Curated · Ranked · Voted", vilket blev falskt när funktionerna togs bort.
  Nu sidans faktiska rubrik och kartans ryggrad som märke.

**2026-09-16: workern avvecklad.** `orgutveckling-votes` och KV `VOTES`
raderade i Cloudflare, `worker/` borttagen. Ikonerna flyttade till repot
(hotlink från orgutveckling.se motsade policyns "enda tredjeparten").
Policyn 2.2 säger båda sakerna i ändringsstycket.



**2026-08-27: integritetspolicy, sidan saknade informationsplikt.**

- Ny `integritet.html` i sidans egen kort- och kartdesign. Beskriver rösterna
  (bara en siffra i KV, inget om vem som röstat), inskickade förslag (titel, url,
  beskrivning, kategori, tidpunkt, inga namn eller mejl), `localStorage`-nycklarna
  och att Google Fonts får besökarens IP.
- Sidfotslänk tillagd i `index.html`.
- Ingen cookiebanner: `localStorage` här är nödvändigt för funktioner besökaren
  själv begär, och då triggas inte samtyckeskravet i lagen om elektronisk
  kommunikation. GDPR:s informationsplikt gäller ändå, och det är den policyn
  fyller.


- Kartan byggd: elva stationer i fyra faser plus ett band för säkerhet och juridik,
  med egen palett och typografi.
- Röstning med nettopoäng, sortering efter röster och en modererad förslagskö med
  dold adminpanel.
- Avsändaren Centrum för Organisations-Utveckling borttagen ur topbar, footer och
  JSON-LD efter flytten till buildapp.se.
- Säkerhetsfix 2026-07-25: `POST /vote` tog emot vilken http-sträng som helst som
  `id` och skrev den som ny KV-nyckel. Nu gäller en allowlist och okänd URL ger 404.

## Verification

- `node contrast.test.js` läser färgtokens ur `:root` i `index.html` och kräver
  4,5:1 för text- och signalfärger, 3:1 för benchmarkfärgerna, mot `--space`
  och `--sheet`. Kör den efter varje ny kopiering från webbverkstad.
- `node C:/dev/webbverkstad/gates/check.mjs C:/dev/ai/index.html` ska ge PASS
  på `index.html` och `integritet.html` (PASS 2026-11-25 efter webbverkstad 5716939, som tog bort X3 för font-preload över `file://`). Grinden behöver webbverkstads `npm ci` (fontkit); huvudcheckouten `C:/dev/webbverkstad` låg 2026-11-25 efter origin och saknade fontkit, kör den från en aktuell checkout.
- `node csp.test.js` och `node --test contrast-math.test.js`.

## Resume here

Ny sida live 2026-10-27. Nästa ändring görs i webbverkstad och kopieras hit.

## Granskning 2026-09-16

Cross-project audit run from elwyn-dash (session 5 in the daily note). Results written to `## Audits` in CONTEXT.md, findings appended to BACKLOG.md under `## Granskning 2026-09-16`. Headers on buildapp.se and the TLS grade are zone-level and are fixed once in Cloudflare, not here.

## Automated audit batch, 2026-10-06

Cross-project run from elwyn-dash with aifabriken `tools/audit-suite.ts` (headers, npm audit, secrets, Actions, markup, axe at one mobile viewport; TLS and Lighthouse not run). Results are the `(automated)` lines under `## Audits` in CONTEXT.md, findings under `## Granskning 2026-10-06` in BACKLOG.md. Markup fail on one rendered `<link as>`; axe 0 violations with 135 contrast nodes left for manual review. Headers fail is the shared buildapp.se CSP without `script-src` (zone Transform Rule, owned by elwyn-dash `docs/security.md` §Open 11), not something this repository can fix. No application code or deployment changed. `reviewedAt` was left alone: the goal and next action above were not reviewed.
