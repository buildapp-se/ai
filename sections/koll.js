// Koll: type your address once, and every test that takes one in its link (data-u) opens with it filled in.
// Nothing is stored and nothing is sent: only the links' href change, the reader still has to click.
(() => {
  const box = document.querySelector('#koll .k-url');
  if (!box) return;
  const input = box.querySelector('input');
  const note = box.querySelector('[role="status"]');
  const idle = note.textContent;
  const links = [...document.querySelectorAll('#koll a[data-u]')].map((a) => [a, a.href]);
  box.hidden = false;
  input.addEventListener('input', () => {
    const v = input.value.trim();
    let u = null;
    try { u = new URL(/^https?:\/\//i.test(v) ? v : `https://${v}`); } catch { /* not an address yet */ }
    if (!v || !u?.hostname.includes('.')) u = null;
    for (const [a, base] of links) {
      a.href = u ? a.dataset.u.replace('{url}', encodeURIComponent(u.href)).replace('{raw}', u.href)
        .replace('{host}', u.hostname).replace('{domain}', u.hostname.replace(/^www\./, '')) : base;
    }
    note.textContent = u ? `De här testen öppnas nu med ${u.hostname} ifylld: ${links.map(([a]) => a.textContent).join(', ')}.` : idle;
  });
})();
