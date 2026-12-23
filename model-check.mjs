// Jämför modellerna på sidan med models.dev. Skriver en rapport om något är nytt eller bytt pris, annars ingenting.
// node model-check.mjs [--save]   --save: dagens läge blir det nya jämförelseläget (model-check.json)
import { readFileSync, writeFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

// provider hos models.dev och vilka id som är bolagets egna (alibaba och mistral säljer även andras)
const SOURCES = {
  anthropic: /./, openai: /./, google: /./, meta: /./, xai: /./, deepseek: /./, moonshotai: /./,
  mistral: /^(?!zai|deepseek)/, alibaba: /^qwen/, vercel: /^microsoft\//,
};

// samma modell heter olika: "Gemini 4 Neon" och "Gemini Neon", "DeepSeek V4.1 Flash 1214" och "DeepSeek-V4.1-Flash"
export const norm = (name) => name.toLowerCase().replace(/^gemini 4 /, 'gemini ')
  .replace(/ \d{4}$/, '').replace(/[^a-z0-9.]/g, '');

export const pageNames = (html, bench) => [...new Set([
  ...[...html.matchAll(/class="m-name">([^<]+)</g)].map((m) => m[1]),
  ...[...bench.matchAll(/\{ m: '([^']+)'/g)].map((m) => m[1]),
])];

export function pick(api) {
  const out = {};
  for (const [provider, own] of Object.entries(SOURCES)) {
    const models = Object.values(api[provider]?.models ?? {}).filter((m) => own.test(m.id));
    if (!models.length) throw new Error(`models.dev saknar ${provider}: byt källa i SOURCES`);
    for (const m of models) {
      if (m.status === 'deprecated' || m.id.endsWith('-latest')) continue;
      const price = [m.cost?.input ?? null, m.cost?.output ?? null];
      // priserna skrivs rakt av i ärendet: text därifrån får aldrig följa med, och ett ändrat format ska synas
      if (price.some((p) => p !== null && !Number.isFinite(p))) throw new Error(`models.dev: ${provider}/${m.id} har priset ${JSON.stringify(price)}, inte tal`);
      out[`${provider}/${m.id}`] = { name: m.name, released: m.release_date, price };
    }
  }
  return out;
}

export function compare(now, saved, names) {
  const onPage = new Set(names.map(norm));
  const known = Object.entries(now);
  const found = new Set(known.map(([, m]) => norm(m.name)));
  return {
    added: known.filter(([id, m]) => !(id in saved) && !onPage.has(norm(m.name))),
    changed: known.filter(([id, m]) => id in saved && onPage.has(norm(m.name)) && String(saved[id]) !== String(m.price)),
    missing: names.filter((n) => !found.has(norm(n))),
  };
}

const sv = (price) => price.map((p) => (p == null ? 'okänt' : String(p).replace('.', ','))).join(' / ');
const code = (s) => '`' + String(s).replace(/[`|\r\n]/g, ' ') + '`'; // text utifrån: inga länkar eller @-omnämnanden

export function report({ added, changed, missing }, saved, savedDate) {
  if (!added.length && !changed.length) return '';
  const out = [`Jämfört med läget ${savedDate}. Priser i dollar per miljon tokens, in / ut, från https://models.dev.`];
  if (added.length) out.push('', '## Nya modeller som inte finns på sidan', '', '| Modell | Id | Släppt | Pris |', '|---|---|---|---|',
    ...added.map(([id, m]) => `| ${code(m.name)} | ${code(id)} | ${code(m.released ?? 'okänt')} | ${sv(m.price)} |`));
  if (changed.length) out.push('', '## Modeller på sidan som bytt pris', '', 'Då stämmer troligen inte kostnaden per uppgift i benchmarks längre.', '',
    '| Modell | Id | Förut | Nu |', '|---|---|---|---|',
    ...changed.map(([id, m]) => `| ${code(m.name)} | ${code(id)} | ${sv(saved[id])} | ${sv(m.price)} |`));
  if (missing.length) out.push('', `Finns på sidan men inte hos models.dev, så de kollas inte: ${missing.join(', ')}.`);
  out.push('', 'Klart eller ointressant: kör `node model-check.mjs --save` i repot och pusha `model-check.json`. Nästa körning stänger ärendet.');
  return out.join('\n') + '\n';
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const file = (name) => new URL(name, import.meta.url);
  const res = await fetch('https://models.dev/api.json', { signal: AbortSignal.timeout(60_000) });
  if (!res.ok) throw new Error(`models.dev svarade ${res.status}`);
  const now = pick(await res.json());
  if (process.argv.includes('--save')) {
    const models = Object.fromEntries(Object.entries(now).sort(([a], [b]) => (a < b ? -1 : 1)).map(([id, m]) => [id, m.price]));
    const saved = new Date().toLocaleDateString('sv-SE', { timeZone: 'Europe/Stockholm' });
    writeFileSync(file('model-check.json'), JSON.stringify({ saved, models }, null, 1).replace(/\[\s+([^,\]]+),\s+([^\]]+?)\s+\]/g, '[$1, $2]') + '\n');
  } else {
    const { saved, models } = JSON.parse(readFileSync(file('model-check.json'), 'utf8'));
    const names = pageNames(readFileSync(file('index.html'), 'utf8'), readFileSync(file('sections/benchmarks.js'), 'utf8'));
    if (names.length < 20) throw new Error(`hittade bara ${names.length} modellnamn på sidan: har HTML:en ändrats?`);
    const diff = compare(now, models, names);
    console.error(`${names.length} modeller på sidan, ${diff.added.length} nya, ${diff.changed.length} bytt pris, kollas inte: ${diff.missing.join(', ')}`);
    process.stdout.write(report(diff, models, saved));
  }
}
