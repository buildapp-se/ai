import test from 'node:test';
import assert from 'node:assert/strict';
import { compare, norm, pageNames, pick, report } from './model-check.mjs';

const m = (id, name, input, extra) => ({ id, name, release_date: '2026-12-01', cost: { input, output: input * 5 }, ...extra });
const provider = (...models) => ({ models: Object.fromEntries(models.map((x) => [x.id, x])) });
const api = (over) => ({
  ...Object.fromEntries(['anthropic', 'openai', 'google', 'meta', 'xai', 'deepseek', 'moonshotai', 'mistral'].map((p) => [p, provider(m('old', 'Old', 1))])),
  alibaba: provider(m('qwen1', 'Qwen1', 1), m('kimi-k3', 'Kimi K3', 1)),
  vercel: provider(m('microsoft/phi-4', 'Phi-4', 1), m('other/x', 'X', 1)),
  ...over,
});
const save = (now) => Object.fromEntries(Object.entries(now).map(([id, x]) => [id, x.price]));

test('namn på sidan och hos models.dev möts', () => {
  assert.equal(norm('Gemini 4 Neon'), norm('Gemini Neon'));
  assert.equal(norm('DeepSeek V4.1 Flash 1214'), norm('DeepSeek-V4.1-Flash'));
  assert.notEqual(norm('GPT-6.1 Terra'), norm('GPT-6.2 Terra'));
});

test('namnen läses ur listan och diagrammet, en gång var', () => {
  assert.deepEqual(pageNames('<span class="m-name">A 1</span><span class="m-name">B</span>', "{ m: 'A 1', c: 'x' },\n{ m: 'C', c: 'x' }"), ['A 1', 'B', 'C']);
});

test('andras modeller, utgångna och latest-alias räknas inte', () => {
  const now = pick(api({ xai: provider(m('g', 'G', 1), m('g-latest', 'G', 1), m('f', 'F', 1, { status: 'deprecated' })) }));
  assert.deepEqual(Object.keys(now).filter((id) => /^(xai|alibaba|vercel)/.test(id)), ['xai/g', 'alibaba/qwen1', 'vercel/microsoft/phi-4']);
});

test('ett bolag som försvinner hos källan är ett fel, inte tystnad', () => {
  assert.throws(() => pick(api({ meta: undefined })), /saknar meta/);
});

test('ett pris som inte är ett tal är ett fel, saknat pris är okänt', () => {
  for (const input of ['2.5', '[x](https://example.com) @alla', NaN, {}]) assert.throws(() => pick(api({ meta: provider(m('a', 'A', 1, { cost: { input, output: 1 } })) })), /meta\/a har priset/);
  assert.deepEqual(pick(api({ meta: provider(m('a', 'A', 1, { cost: undefined }), m('b', 'B', 1, { cost: { input: 0, output: null } })) }))['meta/a'].price, [null, null]);
});

test('oförändrat ger tom rapport', () => {
  const now = pick(api());
  assert.equal(report(compare(now, save(now), ['Old']), save(now), '2026-12-23'), '');
});

test('ny modell och nytt pris på sidan rapporteras, resten inte', () => {
  const saved = save(pick(api({ openai: provider(m('a', 'A', 1), m('gammal', 'Gammal', 1)) })));
  const now = pick(api({ openai: provider(m('a', 'A', 2.5), m('gammal', 'Gammal', 2), m('b', '@b|`x`', 1), m('c', 'C', 1)) }));
  const diff = compare(now, saved, ['A', 'C', 'Bara här']);
  assert.deepEqual(diff.added.map(([id]) => id), ['openai/b']); // C finns redan på sidan
  assert.deepEqual(diff.changed.map(([id]) => id), ['openai/a']); // Gammal finns inte på sidan
  assert.deepEqual(diff.missing, ['Bara här']);
  const text = report(diff, saved, '2026-12-23');
  assert.match(text, /\| `A` \| `openai\/a` \| 1 \/ 5 \| 2,5 \/ 12,5 \|/);
  assert.match(text, /\| `@b  x ` \|/);
});
