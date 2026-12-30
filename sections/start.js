// Sortable tables: any <table data-sortable> on the page. Click a header: ascending, again: descending.
// ponytail: lives in start.js because start is the first section with such a table; benchmarks keeps its own range-aware sorter.
(() => {
  const RANK = { Ja: 2, 'Ej officiellt': 1, Nej: 0 }; // verifiera's support matrix
  const key = (cell) => {
    const t = cell.textContent.trim();
    if (t in RANK) return RANK[t];
    const n = t.match(/\d+(?:,\d+)?(?=\s*kr)/) ?? t.match(/\d+(?:,\d+)?/); // "20 dollar ≈ 210 kr" is 210, next to "249 kr"
    return n ? +n[0].replace(',', '.') : t;
  };
  for (const table of document.querySelectorAll('table[data-sortable]')) {
    const heads = [...table.tHead.rows[0].cells];
    heads.forEach((th, col) => {
      if (!th.textContent.trim()) return;
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 't-sort';
      b.append(...th.childNodes);
      th.append(b);
      b.addEventListener('click', () => {
        const dir = th.getAttribute('aria-sort') === 'ascending' ? 'descending' : 'ascending';
        heads.forEach((h) => h.removeAttribute('aria-sort'));
        th.setAttribute('aria-sort', dir);
        const sign = dir === 'ascending' ? 1 : -1, body = table.tBodies[0];
        [...body.rows]
          .sort((a, c) => {
            const x = key(a.cells[col]), y = key(c.cells[col]);
            return sign * (typeof x === 'number' && typeof y === 'number' ? x - y : String(x).localeCompare(String(y), 'sv'));
          })
          .forEach((r) => body.append(r));
      });
    });
  }
})();

// "Se en sida bli till": the button checks the next radio, start.css does the rest. "Prova sidan": prova.js.
(() => {
  const box = document.getElementById('vaxer');
  const steps = [...box.querySelectorAll('[name="vx"]')];
  const now = document.getElementById('vx-now');
  // The second picture comes with the first, the rest when the reader starts, so the button never opens a step on an empty frame.
  const pics = [...box.querySelectorAll('.vx-pic img')];
  const fetchSecond = () => { pics[1].loading = 'eager'; };
  if (pics[0].naturalWidth) fetchSecond(); else pics[0].addEventListener('load', fetchSecond, { once: true });
  const fetchAll = () => { for (const img of pics) img.loading = 'eager'; };
  box.querySelector('.vx-steps').addEventListener('change', fetchAll);
  box.querySelector('.vx-next').addEventListener('click', () => {
    fetchAll();
    const n = (steps.findIndex((s) => s.checked) + 1) % steps.length;
    steps[n].checked = true;
    now.textContent = `Steg ${n + 1} av ${steps.length}. Du skrev: ${box.querySelector(`.vx-step.vx-${n + 1} .vx-text`).textContent}`;
  });
  box.classList.add('has-next');
})();
