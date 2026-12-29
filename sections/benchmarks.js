// Benchmarks quadrant chart. Data: Artificial Analysis leaderboard, fetched 2026-12-29, index v5.1.1 (see benchmarks.sources.md).
// Each point: [setting, Intelligence Index, cost per index task in USD]. Points of one model are joined low -> max.
const BENCH = [
  { m: 'Claude Opus 5.6', c: 'anthropic', p: [['low', 59, 1.44], ['medium', 59, 1.62], ['high', 61, 2.2], ['xhigh', 62, 3.48], ['max', 65, 11.54]] },
  { m: 'Claude Fable 5.2', c: 'anthropic', p: [['low', 51, 3.74], ['medium', 54, 4.57], ['high', 58, 11], ['xhigh', 59, 18.22], ['max', 62, 32.67]] },
  { m: 'GPT-6.3 Astra', c: 'openai', p: [['low', 39, 0.41], ['medium', 54, 1.2], ['high', 58, 2.39], ['xhigh', 59, 3.38], ['max', 61, 8.71]] },
  { m: 'Gemini Neon', c: 'google', l: 'r', dy: 5, p: [['low', 39, 1.02], ['medium', 51, 3.58], ['high', 57, 4.36], ['xhigh', 59, 10.81]] },
  { m: 'Claude Sonnet 5.6', c: 'anthropic', l: 'bl', p: [['low', 46, 0.56], ['medium', 49, 0.74], ['high', 54, 1.42], ['xhigh', 57, 2.84], ['max', 59, 7.96]] },
  { m: 'Gemini Carbon', c: 'google', l: 'r', dy: 5, p: [['low', 50, 8.05], ['medium', 53, 7.45], ['high', 55, 8.75]] },
  { m: 'Gemini Helium', c: 'google', l: 'l', dy: 4, p: [['minimal', 21, 0.18], ['low', 25, 0.27], ['medium', 40, 0.91], ['high', 50, 2.25], ['xhigh', 55, 3.8]] },
  { m: 'GPT-6.2 Sol', c: 'openai', l: 'l', dy: -8, p: [['low', 36, 0.22], ['medium', 48, 0.47], ['high', 51, 0.65], ['xhigh', 52, 0.73], ['max', 54, 1.14]] },
  { m: 'GPT-6.1 Terra', c: 'openai', p: [['low', 25, 0.08], ['medium', 34, 0.2], ['high', 38, 0.31], ['xhigh', 41, 0.46], ['max', 47, 1.08]] },
  { m: 'Kimi K3.2 Flash', c: 'moonshot', p: [['low', 28, 0.35], ['medium', 33, 0.59], ['high', 39, 0.8], ['xhigh', 41, 0.96], ['max', 44, 1.64]] },
  { m: 'Kimi K3.1 Pro', c: 'moonshot', p: [['max', 43, 4.55]] },
  { m: 'Muse Wonder', c: 'meta', l: 'r', dy: 5, p: [['high', 37, 5.64], ['max', 40, 8.32]] },
  { m: 'DeepSeek-V4.1-Flash', c: 'deepseek', l: 'l', dy: 0, p: [['low', 35, 0.77], ['high', 37, 1.14], ['max', 40, 1.17]] },
  { m: 'Qwen4-Max', c: 'qwen', p: [['standard', 39, 2.38]] },
  { m: 'Muse Ember 1.1', c: 'meta', p: [['high', 34, 0.07], ['xhigh', 36, 0.08], ['max', 37, 0.09]] },
  { m: 'Mistral 5 Flash', c: 'mistral', l: 'br', p: [['max', 37, 0.97]] },
  { m: 'Grok 4.7', c: 'xai', p: [['low', 28, 4.38], ['high', 34, 13.13], ['xhigh', 34, 16.07]] },
  { m: 'Claude Haiku 5.5', c: 'anthropic', p: [['low', 17, 0.18], ['medium', 22, 0.46], ['high', 26, 0.84], ['xhigh', 31, 1.33], ['max', 34, 2.28]] },
  { m: 'Mistral 5 Nano', c: 'mistral', l: 'l', dy: 5, p: [['max', 34, 0.57]] },
  { m: 'Muse Glimmer 1.5', c: 'meta', l: 'br', p: [['xhigh', 31, 2.77]] },
  { m: 'Mistral Large 4', c: 'mistral', p: [['high', 24, 1.79]] },
  { m: 'GPT-6 Luna', c: 'openai', p: [['medium', 16, 0.05], ['high', 19, 0.11], ['xhigh', 21, 0.16], ['max', 24, 0.27]] },
  { m: 'Qwen4-35B-A3B', c: 'qwen', l: 'br', p: [['xhigh', 24, 0.24]] },
];
// company colours: --bm-<id> in benchmarks.css (planet colours from src/main.js LOOKS)
// OpenAI, xAI and Moonshot all have near-white colours, so two of them get their own marker shape.
const SHAPE = { moonshot: 'square', xai: 'diamond' };

const SPLIT = { idx: 45, usd: 1 }; // where the quadrants divide (our choice, not the source's)

if (typeof document !== 'undefined') (() => {
  const box = document.getElementById('bm-chart');
  if (!box) return;
  const NS = 'http://www.w3.org/2000/svg';
  const sv = (n) => String(n).replace('.', ',');
  const el = (tag, attrs, text) => {
    const e = document.createElementNS(NS, tag);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    if (text != null) e.textContent = text;
    return e;
  };
  // a point marker: circle, or square/diamond of about the same visual weight
  const mark = (shape, x, y, r, cls) => {
    if (!shape) return el('circle', { cx: x, cy: y, r, class: cls });
    const d = shape === 'square' ? r * 0.9 : r * 1.3;
    const pts = shape === 'square' ? [[-d, -d], [d, -d], [d, d], [-d, d]] : [[0, -d], [d, 0], [0, d], [-d, 0]];
    return el('polygon', { points: pts.map(([a, b]) => `${x + a},${y + b}`).join(' '), class: cls });
  };

  function draw() {
    const W = Math.max(300, box.clientWidth);
    const narrow = W < 800; // under this the 21 names run into each other: numbers instead
    const H = narrow ? 600 : 560;
    const pad = { l: 36, r: narrow ? 10 : 24, t: 16, b: 44 };
    const lx = Math.log10(0.04), hx = Math.log10(40); // x: log scale, 0,04 to 40 USD
    const ly = 12, hy = 68;
    const X = (usd) => pad.l + ((Math.log10(usd) - lx) / (hx - lx)) * (W - pad.l - pad.r);
    const Y = (i) => pad.t + (1 - (i - ly) / (hy - ly)) * (H - pad.t - pad.b);

    const svg = el('svg', { viewBox: `0 0 ${W} ${H}`, width: W, height: H, role: 'img', 'aria-labelledby': 'bm-svg-title bm-svg-desc' });
    svg.append(el('title', { id: 'bm-svg-title' }, 'AI-modeller efter förmåga och kostnad'));
    svg.append(el('desc', { id: 'bm-svg-desc' }, 'Spridningsdiagram. Lodrät axel: Artificial Analysis Intelligence Index. Vågrät axel: genomsnittlig kostnad i USD för en uppgift i testet, logaritmisk skala. Linjer binder ihop samma modell med olika lång betänketid. Kimi visas med fyrkant och Grok med romb. Samma siffror finns i tabellen under diagrammet.'));

    // quadrants: each is a click target that highlights the models with a point inside it
    const qx = X(SPLIT.usd), qy = Y(SPLIT.idx);
    const zr = { goodcheap: [pad.l, pad.t, qx, qy], goodexp: [qx, pad.t, W - pad.r, qy], cheapweak: [pad.l, qy, qx, H - pad.b], expweak: [qx, qy, W - pad.r, H - pad.b] };
    for (const [z, [x1, y1, x2, y2]] of Object.entries(zr)) {
      const r = el('rect', { x: x1, y: y1, width: x2 - x1, height: y2 - y1, class: `bm-zone${z === 'goodcheap' ? ' bm-good' : ''}`, 'data-zone': z });
      r.addEventListener('click', () => setZone(zone === z ? null : z));
      svg.append(r);
    }
    const ql = [
      ['Bra och billig', pad.l + 6, pad.t + 16, 'start'],
      ['Bra men dyr', W - pad.r - 6, pad.t + 16, 'end'],
      ['Billig men svagare', pad.l + 6, H - pad.b - 8, 'start'],
      ['Dyr och svagare', W - pad.r - 6, H - pad.b - 8, 'end'],
    ];
    for (const [t, x, y, a] of ql) svg.append(el('text', { x, y, 'text-anchor': a, class: 'bm-q' }, t));

    // grid + axes
    for (const v of [0.1, 1, 10]) {
      svg.append(el('line', { x1: X(v), x2: X(v), y1: pad.t, y2: H - pad.b, class: v === SPLIT.usd ? 'bm-split' : 'bm-grid' }));
      svg.append(el('text', { x: X(v), y: H - pad.b + 16, 'text-anchor': 'middle', class: 'bm-tick' }, sv(v)));
    }
    for (const v of [20, 30, 40, 50, 60]) {
      svg.append(el('line', { x1: pad.l, x2: W - pad.r, y1: Y(v), y2: Y(v), class: 'bm-grid' }));
      svg.append(el('text', { x: pad.l - 6, y: Y(v) + 4, 'text-anchor': 'end', class: 'bm-tick' }, v));
    }
    svg.append(el('line', { x1: pad.l, x2: W - pad.r, y1: qy, y2: qy, class: 'bm-split' }));
    svg.append(el('text', { x: (pad.l + W - pad.r) / 2, y: H - 6, 'text-anchor': 'middle', class: 'bm-axis' }, 'USD per uppgift i testet (billigare åt vänster)'));

    // series
    // narrow: every end point is taken from the start, then each number takes the first free side of its own point
    const taken = narrow ? BENCH.map((s) => { const [, i, u] = s.p[s.p.length - 1]; return [X(u) - 5, Y(i) - 5, X(u) + 5, Y(i) + 5]; }) : [];
    const freeSpot = (x, y, right, text) => {
      const w = text.length * 8.5;
      const spots = [right, !right].map((r) => [r ? x - 8 : x + 8, y + 4, r ? 'end' : 'start']).concat([[x, y + 19, 'middle'], [x, y - 9, 'middle']]);
      const boxOf = ([tx, ty, a]) => { const l = a === 'end' ? tx - w : a === 'start' ? tx : tx - w / 2; return [l, ty - 11, l + w, ty + 1]; };
      const free = (b) => b[0] >= pad.l && b[2] <= W && !taken.some((t) => b[0] < t[2] && b[2] > t[0] && b[1] < t[3] && b[3] > t[1]);
      const spot = spots.find((s) => free(boxOf(s))) ?? spots[0];
      taken.push(boxOf(spot));
      return spot;
    };
    BENCH.forEach((s, rank) => {
      const g = el('g', { style: `--c:var(--bm-${s.c})`, class: 'bm-series', 'data-i': rank });
      g.addEventListener('click', () => toggle(rank));
      g.addEventListener('pointerenter', () => rows[rank]?.classList.add('is-hover'));
      g.addEventListener('pointerleave', () => rows[rank]?.classList.remove('is-hover'));
      if (s.p.length > 1) g.append(el('polyline', { points: s.p.map(([, i, u]) => `${X(u)},${Y(i)}`).join(' '), class: 'bm-trail' }));
      s.p.forEach(([set, i, u], k) => {
        const last = k === s.p.length - 1;
        const dot = mark(SHAPE[s.c], X(u), Y(i), last ? 5 : 3, 'bm-dot');
        dot.append(el('title', {}, `${s.m} (${set}): index ${i}, ${u.toFixed(2).replace('.', ',')} USD per uppgift`));
        g.append(dot);
      });
      const [, ti, tu] = s.p[s.p.length - 1];
      // narrow: the table's rank number (freeSpot above). Desktop: name, nudged by s.l (b = below, l/r = side) and s.dy (px down).
      const l = narrow ? '' : (s.l ?? '');
      const right = l ? l.includes('l') : X(tu) > W * 0.72;
      const dy = s.dy ?? (l.includes('b') ? 16 : -6);
      const label = narrow ? String(rank + 1) : s.m;
      const [x, y, anchor] = narrow ? freeSpot(X(tu), Y(ti), right, label) : [X(tu) + (right ? -8 : 8), Y(ti) + dy, right ? 'end' : 'start'];
      g.append(el('text', { x, y, 'text-anchor': anchor, class: 'bm-label' }, label));
      svg.append(g);
    });
    const parts = [svg];
    if (narrow) parts.push(Object.assign(document.createElement('p'), { className: 'bm-key', textContent: 'Siffrorna i diagrammet är modellens nummer i tabellen nedan.' }));
    box.replaceChildren(...parts);
    apply();
  }

  // ---------- highlighting: a quadrant (button or click in the chart) or picked models (table rows, chart lines) ----------
  const ZONES = [[null, 'Alla'], ['goodcheap', 'Bra och billig'], ['goodexp', 'Bra men dyr'], ['cheapweak', 'Billig men svagare'], ['expweak', 'Dyr och svagare']];
  const inZone = (z, [, i, u]) => (z.startsWith('good') ? i >= SPLIT.idx : i < SPLIT.idx) && (z.endsWith('cheap') || z === 'cheapweak' ? u <= SPLIT.usd : u > SPLIT.usd);
  let zone = null;
  const picked = new Set();
  const section = box.closest('section') ?? document;
  const rows = [...section.querySelectorAll('.bm-table tbody tr')];
  const bar = Object.assign(document.createElement('div'), { className: 'bm-filter', role: 'group' });
  bar.setAttribute('aria-label', 'Markera modeller');
  const btns = ZONES.map(([z, label]) => {
    const b = Object.assign(document.createElement('button'), { type: 'button', textContent: label });
    b.addEventListener('click', () => setZone(z));
    bar.append(b);
    return [z, b];
  });
  box.before(bar);
  rows.forEach((tr, i) => {
    // the model name becomes a button, so a row can be picked by keyboard too
    const th = tr.querySelector('th');
    const b = Object.assign(document.createElement('button'), { type: 'button', className: 'bm-pick' });
    b.append(...th.childNodes);
    th.append(b);
    b.addEventListener('click', () => toggle(i));
  });
  // Sortable table: click a header for ascending, again for descending. Ranges ("42–58") sort by their
  // best end: highest score, lowest price.
  const tbody = section.querySelector('.bm-table tbody');
  const heads = [...section.querySelectorAll('.bm-table thead th')];
  const nums = (t) => (t.match(/\d+(?:,\d+)?/g) ?? []).map((n) => +n.replace(',', '.'));
  const KEYS = [
    (tr) => +tr.cells[0].textContent,
    (tr) => tr.cells[1].textContent.trim(),
    (tr) => tr.cells[2].textContent.trim(),
    (tr) => Math.max(...nums(tr.cells[3].textContent)),
    (tr) => Math.min(...nums(tr.cells[4].textContent)),
  ];
  heads.forEach((th, col) => {
    if (!KEYS[col]) return;
    const b = Object.assign(document.createElement('button'), { type: 'button', className: 'bm-sort' });
    b.append(...th.childNodes);
    th.append(b);
    b.addEventListener('click', () => {
      const dir = th.getAttribute('aria-sort') === 'ascending' ? 'descending' : 'ascending';
      heads.forEach((h) => h.removeAttribute('aria-sort'));
      th.setAttribute('aria-sort', dir);
      const key = KEYS[col], sign = dir === 'ascending' ? 1 : -1;
      const sorted = [...tbody.rows].sort((a, c) => {
        const x = key(a), y = key(c);
        return sign * (typeof x === 'string' ? x.localeCompare(y, 'sv') : x - y);
      });
      tbody.append(...sorted);
    });
  });

  function setZone(z) { zone = z; picked.clear(); apply(); }
  function toggle(i) { zone = null; picked.has(i) ? picked.delete(i) : picked.add(i); apply(); }
  function apply() {
    const on = (i) => (picked.size ? picked.has(i) : zone ? BENCH[i].p.some((pt) => inZone(zone, pt)) : true);
    const active = picked.size > 0 || zone !== null;
    box.querySelectorAll('.bm-series').forEach((g) => {
      const i = +g.dataset.i;
      g.classList.toggle('is-dim', active && !on(i));
      g.classList.toggle('is-on', active && on(i));
    });
    box.querySelectorAll('.bm-zone').forEach((r) => r.classList.toggle('is-on', r.dataset.zone === zone));
    rows.forEach((tr, i) => {
      tr.classList.toggle('is-dim', active && !on(i));
      tr.classList.toggle('is-on', active && on(i));
      tr.querySelector('.bm-pick')?.setAttribute('aria-pressed', String(picked.has(i)));
    });
    for (const [z, b] of btns) b.setAttribute('aria-pressed', String(!picked.size && z === zone));
  }
  draw();
  let w = box.clientWidth;
  new ResizeObserver(() => { if (box.clientWidth !== w) { w = box.clientWidth; draw(); } }).observe(box);
})();
