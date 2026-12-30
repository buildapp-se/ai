// "Samma uppdrag, fyra AI:er": opens a saved page in a sandboxed frame (for #vaxer in Kom igång too), and shows the names once the reader has chosen. Nothing is stored or sent.
(() => {
  const sec = document.getElementById('prova');
  const box = sec.querySelector('dialog');
  const load = box.querySelector('.pv-load');
  sec.classList.add('has-prova');

  // The page runs without this site's origin: no storage, no cookies, no way out. Why srcdoc and not src: prova.mjs.
  let turn = 0, opener;
  async function open(btn) {
    const mine = ++turn;
    opener = btn;
    box.querySelector('h3').textContent = btn.dataset.title;
    load.textContent = 'Hämtar sidan …';
    btn.focus({ preventScroll: true }); // a dialog gives focus back to where it was, and Safari does not focus a clicked button
    box.showModal();
    if (!history.state?.prova) history.pushState({ prova: true }, ''); // the browser's Back closes the page, see below
    box.querySelector('[data-close]').focus();
    try {
      const res = await fetch(btn.dataset.page);
      if (!res.ok) throw new Error(`${res.status}`);
      const html = await res.text();
      if (mine !== turn) return; // closed meanwhile
      const frame = document.createElement('iframe');
      frame.setAttribute('sandbox', 'allow-scripts');
      frame.title = btn.dataset.title;
      frame.srcdoc = html;
      frame.onload = () => frame.focus(); // the keys belong to the page: on Stäng, the space bar that starts a game closed it. Not before it can pass on Escape
      load.textContent = '';
      box.append(frame);
    } catch {
      if (mine === turn) load.textContent = 'Sidan gick inte att hämta. Kontrollera nätet, stäng och försök igen.';
    }
  }
  // Closed with Stäng or Escape, the extra history step goes too; `leaving` keeps that from closing a page opened right after.
  let leaving = false;
  box.addEventListener('close', () => {
    turn++;
    box.querySelector('iframe')?.remove(); // a game must not keep running
    if (history.state?.prova) { leaving = true; history.back(); }
  });
  addEventListener('popstate', () => {
    if (leaving) leaving = false; else if (box.open) box.close(); else return;
    if (!box.open) setTimeout(() => opener.focus({ preventScroll: true })); // with a #section in the address, the step back drops the focus
  });
  box.querySelector('[data-close]').addEventListener('click', () => box.close());
  // Escape pressed inside the frame never reaches this page: lank.js passes it on.
  addEventListener('message', (e) => { if (e.data === 'prova-close' && e.source === box.querySelector('iframe')?.contentWindow) box.close(); });

  // "Se en sida bli till" in Kom igång opens its versions here too.
  const vaxer = document.getElementById('vaxer');
  vaxer.classList.add('has-prova');
  vaxer.addEventListener('click', (e) => {
    if (e.target.closest('.vx-open, .vx-pic')) open(vaxer.querySelector(`.vx-open.${vaxer.querySelector('[name="vx"]:checked').id}`));
  });

  function choose(task, card) {
    task.classList.toggle('is-shown', card !== null);
    for (const c of task.querySelectorAll('.pv-card')) {
      c.classList.toggle('is-yours', c === card);
      c.querySelector('.pv-yours').hidden = c !== card;
      c.querySelector('[data-pick]').setAttribute('aria-pressed', String(c === card));
    }
    const text = (s) => card.querySelector(s).textContent;
    task.querySelector('.pv-said').textContent = card ? `Du valde ${card.querySelector('h3').firstChild.textContent.trim()}, byggd av ${text('.pv-name b')} med ${text('.pv-name span')}.` : '';
    task.querySelector('[data-show]').textContent = card ? 'Dölj namnen och börja om' : 'Visa namnen utan att välja';
  }

  for (const task of sec.querySelectorAll('.pv-for')) {
    task.addEventListener('click', (e) => {
      const card = e.target.closest('.pv-card');
      if (e.target.closest('[data-page], .pv-card img')) open(card.querySelector('[data-page]'));
      else if (e.target.closest('[data-pick]')) choose(task, card);
      else if (e.target.closest('[data-show]')) {
        if (task.classList.contains('is-shown')) return choose(task, null);
        task.classList.add('is-shown');
        task.querySelector('.pv-said').textContent = 'Nu står namnen under varje sida.';
        task.querySelector('[data-show]').textContent = 'Dölj namnen och börja om';
      }
    });
  }
})();
