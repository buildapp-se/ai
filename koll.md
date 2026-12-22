# Det här ska din sida klara

Checklistan från https://buildapp.se/ai/#koll, 28 punkter. Varje punkt säger vad som ska gälla, och sedan hur du kollar det och vilken gräns som gäller.

## Säkerhet

- **Krypterad anslutning.** Sidan ska bara gå att nå via https, och http ska skicka vidare dit. Annars kan andra på samma wifi läsa och ändra trafiken. Kolla: [SSL Labs](https://www.ssllabs.com/ssltest/), sikta på betyget A
- **Säkerhetshuvuden.** Små instruktioner servern skickar med varje sida, som talar om för webbläsaren vad som är tillåtet. De försvårar flera vanliga attacker. Kolla: [Mozilla Observatory](https://developer.mozilla.org/en-US/observatory), [securityheaders.com](https://securityheaders.com/)
- **Vanliga attacker.** De tio största riskkategorierna enligt OWASP, till exempel att se någon annans data genom att ändra ett nummer i adressen. Viktigast om sidan har inloggning. Kolla: [OWASP Top 10](https://top10.owasp.org/) som lista till agenten, [ZAP:s passiva skanning (baseline)](https://www.zaproxy.org/docs/docker/baseline-scan/), som bara tittar och inte attackerar
- **Skydd mot spam och överbelastning.** Formulär och knappar som sparar något behöver ett tak, annars kan ett skript fylla din databas på en natt. Gratis: [Cloudflare Turnstile](https://www.cloudflare.com/products/turnstile/) mot robotar, plus en gräns per användare och dag

## Koden

- **Kända hål i paketen.** Din sida bygger på kod andra skrivit. När ett hål hittas i den kod du lånat behöver du uppdatera. Kolla: [npm audit](https://docs.npmjs.com/cli/commands/npm-audit) före varje publicering
- **Inga hemligheter i koden.** Lösenord och API-nycklar får aldrig ligga i koden, inte ens i en gammal version. Den som ser historiken ser nyckeln. Lägg dem i en `.env`-fil och skriv in den i `.gitignore`, innan du sparar till git första gången, så tar git aldrig med den. Har en nyckel redan kommit med: byt ut den, det räcker inte att ta bort den. Kolla: [gitleaks](https://github.com/gitleaks/gitleaks), [GitHubs hemlighetsskanning](https://docs.github.com/en/code-security/concepts/secret-security/secret-scanning)
- **Inga personuppgifter i historiken.** Innan ett repo blir publikt: sök igenom alla gamla versioner efter namn och adresser. Det som raderats i dag finns kvar i historiken. Kolla: be agenten söka igenom hela git-historiken
- **Säkra automatiska flöden.** Har du GitHub Actions (kod som körs automatiskt på GitHub) ska lånade steg vara låsta till en exakt commit (SHA) och ha så lite behörighet som möjligt. Kolla: [zizmor](https://github.com/zizmorcore/zizmor)
- **Tester som faktiskt säger ifrån.** Ett test som aldrig blir rött skyddar inget. Mutationstest ändrar koden med flit och ser om testerna märker det. Kolla: [Stryker](https://stryker-mutator.io)

## Alla ska kunna använda den

- **Tillgänglighet.** Sidan ska fungera med skärmläsare och tangentbord, och texten ska synas tydligt mot bakgrunden. För offentlig sektor är det lag, och sedan 28 juni 2025 även för bland annat e-handel och banktjänster till konsumenter. Små tjänsteföretag (färre än tio anställda och högst 2 miljoner euro i omsättning) är undantagna. Kolla: [WAVE](https://wave.webaim.org), och gå igenom sidan med bara Tab-tangenten. Måttstock: [WCAG 2.2 AA](https://www.w3.org/WAI/standards-guidelines/wcag/)
- **Lätt att använda.** Knappar stora nog för en tumme (minst 44 pixlar), svar direkt på varje klick och få val åt gången. Läs: [Laws of UX](https://lawsofux.com)
- **Mobil och flera webbläsare.** De flesta besökare kommer från mobilen, och Safari och Firefox visar ibland saker annorlunda än Chrome. Kolla: [mobilläget i Chrome](https://developer.chrome.com/docs/devtools/device-mode), [Playwright](https://playwright.dev) för Firefox och Safari-motorn

## Fart

- **Snabb på en vanlig mobil.** Sidan ska visa sitt viktigaste innehåll inom 2,5 sekunder och inte hoppa runt medan den laddar. Långsamma sidor lämnas och rankas lägre. Kolla: [PageSpeed Insights](https://pagespeed.web.dev), sikta på 90 eller mer

## Synas på nätet

- **Felfri kod och hela länkar.** Trasig HTML kan se rätt ut i en webbläsare och fel i en annan, och döda länkar får sidan att se övergiven ut. Kolla: [W3C-validatorn](https://validator.w3.org/nu/), [W3C:s länkkontroll](https://validator.w3.org/checklink)
- **En riktig 404-sida.** En adress som inte finns ska ge en hjälpsam sida med väg tillbaka, och svara ”404” så att Google inte sparar den. Kolla: skriv en påhittad adress på din sida och se vad som händer
- **Google hittar sidan.** Titel och beskrivning på varje sida, en sitemap (lista över alla sidor) och inget som av misstag säger åt Google att låta bli. Kolla: [Google Search Console](https://search.google.com/search-console/about)
- **Delningsbild.** När någon delar länken i Messenger eller på LinkedIn ska en bild och en rubrik synas, inte en grå ruta. Kolla: [opengraph.xyz](https://www.opengraph.xyz)
- **Ikon i fliken.** En favicon (den lilla ikonen i webbläsarfliken) gör sidan lätt att hitta bland tjugo öppna flikar och i bokmärken. Kolla: [Favicon checker](https://realfavicongenerator.net/favicon-checker)

## Juridik och integritet

- **Personuppgifter enligt GDPR.** Sparar sidan namn, mejl eller annat om människor ska du kunna säga varför, hur länge och hur man får det raderat. Läs: [IMY om GDPR](https://www.imy.se/verksamhet/dataskydd/det-har-galler-enligt-gdpr/)
- **Kakor och samtycke.** Kakor och liknande lagring (även localStorage) som inte behövs för att sidan ska fungera, till exempel för statistik och reklam, kräver ett ja från besökaren innan de sätts. Läs: [PTS om kakor](https://www.pts.se/internet-och-telefoni/kakor-cookies/)
- **Inga oväntade spårare.** Typsnitt, kartor och videoklipp från andra kan skicka dina besökares adresser vidare utan att du vet om det. Kolla: [Blacklight](https://themarkup.org/blacklight)
- **Rätt att använda bilder och typsnitt.** Allt du inte gjort själv har en licens. Kolla att den tillåter din användning, och skriv ut upphovspersonen där licensen kräver det. Kolla: licensen där du hämtade filen

## Drift

- **Säkerhetskopior som går att återställa.** En kopia du aldrig provat att läsa tillbaka är en förhoppning. Återställ en gång till ett testställe, så vet du. Kolla: be agenten exportera databasen och läsa in den på nytt
- **Du får veta när den ligger nere.** En tjänst som besöker sidan med jämna mellanrum och mejlar dig när den inte svarar. Gratis: [UptimeRobot](https://uptimerobot.com)
- **Du får veta när något går fel.** Fel som besökarna får ska hamna i en logg du ser, inte bara försvinna. Gratis att börja: [Sentry](https://sentry.io)
- **Domänen förnyas.** Glömmer du att betala tar någon annan adressen. Slå på automatisk förnyelse och skriv upp när den går ut. Läs: [Internetstiftelsen om domäner](https://internetstiftelsen.se/domaner/)
- **Mejl som kommer fram.** Skickar sidan mejl behöver domänen SPF, DKIM och DMARC, tre inställningar som visar att mejlet verkligen kommer från dig. Annars hamnar det i skräpposten. Kolla: [internet.nl](https://internet.nl), testet för e-post
- **Tak för kostnader.** AI-tjänster och molntjänster tar betalt per anrop. Sätt ett utgiftstak och en gräns per dag, så kostar en bugg inte tusentals kronor. Kolla: inställningarna för betalning och gränser hos varje tjänst du använder
