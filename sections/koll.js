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
  // left: the reader has left the field (change), so a wrong entry gets a hint; while typing it stays quiet
  const update = (left) => {
    const v = input.value.trim();
    let u = null;
    try { u = new URL(/^https?:\/\//i.test(v) ? v : `https://${v}`); } catch { /* not an address yet */ }
    // a name on the net: dot-separated labels and a letter top domain. Rejects "...", "www.", "min sida.se", IPs, localhost.
    if (!v || !/^([a-z0-9-]+\.)+([a-z]{2,}|xn--[a-z0-9-]+)$/.test(u?.hostname ?? '')) u = null;
    else u.username = u.password = ''; // kontakt@minsida.se typed by mistake: the tools get only the site
    for (const [a, base] of links) {
      a.href = u ? a.dataset.u.replace('{url}', encodeURIComponent(u.href)).replace('{raw}', () => u.href) // a function: $ in an address is no pattern
        .replace('{host}', u.hostname).replace('{domain}', u.hostname.replace(/^www\./, '')) : base;
    }
    // the name as typed: the URL holds punycode (xn--rksmrgs-5wao1o.se for räksmörgås.se)
    const shown = v.replace(/^https?:\/\//i, '').replace(/^[^/]*@/, '').split(/[/:?#]/)[0].toLowerCase();
    note.textContent = u ? `De här testen öppnas nu med ${shown} ifylld: ${links.map(([a]) => a.textContent).join(', ')}.`
      : v && left ? 'Det där ser inte ut som en adress på nätet. Skriv den som minsida.se, så öppnas testen med den ifylld.' : idle;
  };
  input.addEventListener('input', () => update(false));
  input.addEventListener('change', () => update(true));
})();
