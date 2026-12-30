
(() => {
  'use strict';

  const canvas = document.getElementById('spel');
  const ctx = canvas.getContext('2d');
  const startSkärm = document.getElementById('startSkärm');
  const slutSkärm = document.getElementById('slutSkärm');
  const startKnapp = document.getElementById('startKnapp');
  const igenKnapp = document.getElementById('igenKnapp');
  const slutRubrik = document.getElementById('slutRubrik');
  const slutPoäng = document.getElementById('slutPoäng');
  const slutAntal = document.getElementById('slutAntal');
  const slutKombo = document.getElementById('slutKombo');
  const slutOmdöme = document.getElementById('slutOmdöme');

  const RUND_TID = 60;

  let W = 0, H = 0, dpr = 1;
  let bakgrund = [];
  let tillstånd = 'start';
  let fallande = [];
  let partiklar = [];
  let texter = [];
  let spawnTid = 0;
  let tidKvar = RUND_TID;
  let poäng = 0, kombo = 0, bästaKombo = 0, fångade = 0, liv = 3;
  let skakTid = 0, blixt = 0;
  let dekorTid = 2, dekor = null;
  const tangenter = { vänster: false, höger: false };
  const korg = { x: 0, målX: 0, w: 110, h: 46, lutning: 0, hast: 0 };

  function korgY() { return H - korg.h - 14; }

  function skapaBakgrund() {
    bakgrund = [];
    const antal = Math.round((W * H) / 9000);
    for (let i = 0; i < antal; i++) {
      bakgrund.push({
        x: Math.random() * W,
        y: Math.random() * H,
        r: Math.random() * 1.6 + 0.4,
        fas: Math.random() * Math.PI * 2,
        v: 0.5 + Math.random() * 1.5
      });
    }
  }

  function anpassa() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = window.innerWidth;
    H = window.innerHeight;
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    canvas.style.width = W + 'px';
    canvas.style.height = H + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    korg.w = Math.max(84, Math.min(130, W * 0.17));
    korg.x = Math.max(korg.w / 2, Math.min(W - korg.w / 2, korg.x || W / 2));
    korg.målX = Math.max(korg.w / 2, Math.min(W - korg.w / 2, korg.målX || W / 2));
    skapaBakgrund();
  }

  function stjärnBana(cx, cy, r, punkter, inre) {
    ctx.beginPath();
    for (let i = 0; i < punkter * 2; i++) {
      const radie = i % 2 === 0 ? r : r * inre;
      const v = (Math.PI / punkter) * i - Math.PI / 2;
      const x = cx + Math.cos(v) * radie;
      const y = cy + Math.sin(v) * radie;
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.closePath();
  }

  function hjärtBana(cx, cy, s) {
    ctx.beginPath();
    ctx.moveTo(cx, cy + s * 0.9);
    ctx.bezierCurveTo(cx - s * 1.2, cy + s * 0.1, cx - s * 0.6, cy - s * 0.9, cx, cy - s * 0.25);
    ctx.bezierCurveTo(cx + s * 0.6, cy - s * 0.9, cx + s * 1.2, cy + s * 0.1, cx, cy + s * 0.9);
    ctx.closePath();
  }

  function ritaMåne(x, y, r) {
    ctx.save();
    ctx.fillStyle = '#f6ecc9';
    ctx.shadowColor = 'rgba(246, 236, 201, 0.8)';
    ctx.shadowBlur = 28;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowBlur = 0;
    ctx.fillStyle = 'rgba(210, 195, 150, 0.55)';
    ctx.beginPath(); ctx.arc(x - r * 0.3, y - r * 0.15, r * 0.22, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(x + r * 0.25, y + r * 0.3, r * 0.16, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(x + r * 0.1, y - r * 0.45, r * 0.12, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }

  function ritaKorg() {
    const x = korg.x, w = korg.w, h = korg.h, y = korgY();
    ctx.save();
    ctx.translate(x, y + h / 2);
    ctx.rotate(korg.lutning);
    ctx.translate(-x, -(y + h / 2));
    ctx.beginPath();
    ctx.moveTo(x - w / 2, y);
    ctx.lineTo(x - w / 2 + 10, y + h);
    ctx.quadraticCurveTo(x, y + h + 8, x + w / 2 - 10, y + h);
    ctx.lineTo(x + w / 2, y);
    ctx.closePath();
    const grad = ctx.createLinearGradient(0, y, 0, y + h + 8);
    grad.addColorStop(0, '#b07a41');
    grad.addColorStop(1, '#6e421d');
    ctx.fillStyle = grad;
    ctx.fill();
    ctx.strokeStyle = 'rgba(50, 28, 10, 0.5)';
    ctx.lineWidth = 2;
    for (let i = -2; i <= 2; i++) {
      ctx.beginPath();
      ctx.moveTo(x + i * (w / 5) * 0.82, y + 2);
      ctx.lineTo(x + i * (w / 5) * 0.55, y + h + 2);
      ctx.stroke();
    }
    for (let i = 1; i <= 2; i++) {
      ctx.beginPath();
      ctx.moveTo(x - w / 2 + 4, y + (h / 3) * i);
      ctx.quadraticCurveTo(x, y + (h / 3) * i + 4, x + w / 2 - 4, y + (h / 3) * i);
      ctx.stroke();
    }
    ctx.beginPath();
    ctx.ellipse(x, y, w / 2 + 4, 10, 0, 0, Math.PI * 2);
    ctx.fillStyle = '#d29a58';
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(x, y, w / 2 - 3, 7, 0, 0, Math.PI * 2);
    ctx.fillStyle = '#38220e';
    ctx.fill();
    ctx.restore();
  }

  function ritaFallande(f) {
    ctx.save();
    ctx.translate(f.x, f.y);
    ctx.rotate(f.rot);
    if (f.typ === 'sten') {
      ctx.beginPath();
      const spikar = 8;
      for (let i = 0; i < spikar * 2; i++) {
        const radie = i % 2 === 0 ? f.radie : f.radie * 0.72;
        const v = (Math.PI / spikar) * i;
        const x = Math.cos(v) * radie;
        const y = Math.sin(v) * radie;
        if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.closePath();
      ctx.fillStyle = '#4b5162';
      ctx.shadowColor = '#20242f';
      ctx.shadowBlur = 8;
      ctx.fill();
      ctx.shadowBlur = 0;
      ctx.fillStyle = '#6b7386';
      ctx.beginPath();
      ctx.arc(-f.radie * 0.25, -f.radie * 0.25, f.radie * 0.35, 0, Math.PI * 2);
      ctx.fill();
      ctx.rotate(-f.rot);
      ctx.fillStyle = '#ffb347';
      ctx.beginPath();
      ctx.arc(0, -f.radie - 4, 2.5 + Math.abs(Math.sin(f.vingla * 6)), 0, Math.PI * 2);
      ctx.fill();
    } else {
      const guld = f.typ === 'guld';
      const r = f.radie;
      ctx.shadowColor = guld ? '#ffae2e' : '#ffe98a';
      ctx.shadowBlur = guld ? 26 : 16;
      const grad = ctx.createRadialGradient(0, 0, r * 0.1, 0, 0, r);
      grad.addColorStop(0, '#ffffff');
      grad.addColorStop(0.55, guld ? '#ffc44d' : '#ffe98a');
      grad.addColorStop(1, guld ? '#ff9d1f' : '#f7c948');
      stjärnBana(0, 0, r, 5, 0.45);
      ctx.fillStyle = grad;
      ctx.fill();
      ctx.shadowBlur = 0;
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.7)';
      ctx.lineWidth = 1;
      ctx.stroke();
    }
    ctx.restore();
  }

  function ritaHUD() {
    const storlek = Math.max(16, Math.min(24, W * 0.045));
    ctx.textAlign = 'left';
    ctx.font = '700 ' + storlek + 'px system-ui, sans-serif';
    ctx.fillStyle = '#eef2ff';
    ctx.fillText('Poäng: ' + poäng, 16, storlek + 14);
    if (tillstånd === 'spelar' && kombo >= 2) {
      const mult = Math.min(1 + Math.floor(kombo / 4), 5);
      ctx.font = '700 ' + Math.round(storlek * 0.72) + 'px system-ui, sans-serif';
      ctx.fillStyle = '#8be9ff';
      ctx.fillText('Kombo x' + mult, 16, storlek * 2 + 18);
    }
    ctx.textAlign = 'right';
    ctx.font = '700 ' + storlek + 'px system-ui, sans-serif';
    ctx.fillStyle = '#eef2ff';
    ctx.fillText('Tid: ' + Math.ceil(tidKvar) + ' s', W - 16, storlek + 14);

    const hs = Math.max(9, storlek * 0.55);
    const cy = storlek + 14;
    for (let i = 0; i < 3; i++) {
      const x = W / 2 + (i - 1) * hs * 2.4;
      ctx.beginPath();
      hjärtBana(x, cy - hs * 0.15, hs);
      if (i < liv) {
        ctx.fillStyle = '#ff5d7a';
        ctx.fill();
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.55)';
        ctx.lineWidth = 1.5;
        ctx.stroke();
      } else {
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.3)';
        ctx.lineWidth = 1.5;
        ctx.stroke();
      }
    }
  }

  function rita(tid) {
    const g = ctx.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, '#0a0f2e');
    g.addColorStop(0.55, '#151c48');
    g.addColorStop(1, '#2a1d55');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);

    ctx.save();
    if (skakTid > 0) {
      const s = skakTid * 16;
      ctx.translate((Math.random() - 0.5) * s, (Math.random() - 0.5) * s);
    }

    for (const s of bakgrund) {
      ctx.globalAlpha = 0.3 + 0.7 * (0.5 + 0.5 * Math.sin(tid * s.v + s.fas));
      ctx.fillStyle = '#dfe6ff';
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    ritaMåne(Math.min(W - 70, W * 0.88), Math.max(60, H * 0.1), Math.max(20, Math.min(34, W * 0.045)));

    if (dekor) {
      const a = Math.max(0, Math.min(1, dekor.liv * 1.6));
      const lg = ctx.createLinearGradient(dekor.x, dekor.y, dekor.x - dekor.vx * 0.3, dekor.y - dekor.vy * 0.3);
      lg.addColorStop(0, 'rgba(255, 255, 255, ' + a.toFixed(3) + ')');
      lg.addColorStop(1, 'rgba(255, 255, 255, 0)');
      ctx.strokeStyle = lg;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(dekor.x, dekor.y);
      ctx.lineTo(dekor.x - dekor.vx * 0.3, dekor.y - dekor.vy * 0.3);
      ctx.stroke();
    }

    for (const f of fallande) ritaFallande(f);

    for (const p of partiklar) {
      ctx.globalAlpha = Math.max(0, p.liv / p.max);
      ctx.fillStyle = p.färg;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.storlek, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    ritaKorg();

    ctx.textAlign = 'center';
    for (const t of texter) {
      ctx.globalAlpha = Math.max(0, t.liv);
      ctx.font = '700 20px system-ui, sans-serif';
      ctx.fillStyle = t.färg;
      ctx.fillText(t.text, t.x, t.y);
    }
    ctx.globalAlpha = 1;

    ctx.restore();

    if (blixt > 0) {
      ctx.fillStyle = 'rgba(255, 90, 90, ' + (blixt * 0.55).toFixed(3) + ')';
      ctx.fillRect(0, 0, W, H);
    }

    ritaHUD();
  }

  function skapaFallande(t) {
    const x = 24 + Math.random() * (W - 48);
    const hast = H * (0.28 + 0.34 * t) * (0.8 + Math.random() * 0.5);
    const r = Math.random();
    let typ = 'stjärna';
    if (t > 0.1 && r < 0.09 + 0.13 * t) typ = 'sten';
    else if (r > 0.94) typ = 'guld';
    fallande.push({
      x, y: -30, vy: hast, vx: (Math.random() - 0.5) * 50,
      typ,
      radie: typ === 'guld' ? 17 : typ === 'sten' ? 15 : 12,
      rot: Math.random() * Math.PI * 2,
      vr: (Math.random() - 0.5) * 3,
      vingla: Math.random() * Math.PI * 2
    });
  }

  function fångad(f) {
    const ky = korgY();
    kombo++;
    fångade++;
    bästaKombo = Math.max(bästaKombo, kombo);
    const mult = Math.min(1 + Math.floor(kombo / 4), 5);
    const p = (f.typ === 'guld' ? 50 : 10) * mult;
    poäng += p;
    texter.push({ x: f.x, y: ky - 18, liv: 1, text: '+' + p, färg: f.typ === 'guld' ? '#ffb347' : '#ffe98a' });
    if (kombo % 4 === 0) {
      texter.push({ x: korg.x, y: ky - 48, liv: 1, text: 'Kombo x' + mult, färg: '#8be9ff' });
    }
    const antal = f.typ === 'guld' ? 26 : 14;
    for (let i = 0; i < antal; i++) {
      const v = Math.random() * Math.PI * 2;
      const s = 60 + Math.random() * 220;
      partiklar.push({
        x: f.x, y: ky,
        vx: Math.cos(v) * s, vy: Math.sin(v) * s - 120,
        liv: 0.5 + Math.random() * 0.4, max: 0.9,
        storlek: 2 + Math.random() * 3,
        färg: f.typ === 'guld' ? '#ffc966' : '#fff3b0'
      });
    }
  }

  function träffadAvSten(f) {
    const ky = korgY();
    liv--;
    kombo = 0;
    skakTid = 0.45;
    blixt = 0.35;
    texter.push({ x: f.x, y: ky - 18, liv: 1, text: 'Aj!', färg: '#ff7b7b' });
    for (let i = 0; i < 18; i++) {
      const v = Math.random() * Math.PI * 2;
      const s = 80 + Math.random() * 260;
      partiklar.push({
        x: f.x, y: ky,
        vx: Math.cos(v) * s, vy: Math.sin(v) * s - 100,
        liv: 0.4 + Math.random() * 0.4, max: 0.8,
        storlek: 2 + Math.random() * 3,
        färg: '#9aa3b8'
      });
    }
    if (liv <= 0) slutSpel('liv');
  }

  function uppdatera(dt) {
    tidKvar -= dt;
    if (tidKvar <= 0) {
      tidKvar = 0;
      slutSpel('tid');
      return;
    }
    const t = 1 - tidKvar / RUND_TID;

    const rikt = (tangenter.höger ? 1 : 0) - (tangenter.vänster ? 1 : 0);
    if (rikt !== 0) {
      korg.målX += rikt * Math.min(W * 1.4, 1100) * dt;
    }
    korg.målX = Math.max(korg.w / 2, Math.min(W - korg.w / 2, korg.målX));
    const dx = korg.målX - korg.x;
    const maxFart = Math.min(W * 2.2, 1600);
    const steg = Math.abs(dx) > maxFart * dt ? Math.sign(dx) * maxFart * dt : dx;
    korg.hast = dt > 0 ? steg / dt : 0;
    korg.x += steg;
    korg.lutning = Math.max(-0.16, Math.min(0.16, korg.hast * 0.00035));

    spawnTid -= dt;
    if (spawnTid <= 0) {
      skapaFallande(t);
      spawnTid = 0.85 - 0.5 * t + Math.random() * 0.25;
      if (t > 0.45 && Math.random() < 0.35) skapaFallande(t);
    }

    const ky = korgY();
    for (let i = fallande.length - 1; i >= 0; i--) {
      const f = fallande[i];
      f.vingla += dt * 3;
      f.y += f.vy * dt;
      f.x += f.vx * dt + Math.sin(f.vingla) * 14 * dt;
      f.rot += f.vr * dt;
      if (f.x < f.radie) { f.x = f.radie; f.vx = Math.abs(f.vx); }
      else if (f.x > W - f.radie) { f.x = W - f.radie; f.vx = -Math.abs(f.vx); }

      if (f.y + f.radie >= ky && f.y - f.radie <= ky + korg.h + 10 &&
          Math.abs(f.x - korg.x) <= korg.w / 2 + f.radie * 0.35) {
        fallande.splice(i, 1);
        if (f.typ === 'sten') träffadAvSten(f); else fångad(f);
        continue;
      }
      if (f.y - f.radie > H) {
        fallande.splice(i, 1);
        if (f.typ === 'sten') {
          for (let p = 0; p < 6; p++) {
            const v = Math.random() * Math.PI * 2;
            const s = 30 + Math.random() * 90;
            partiklar.push({
              x: f.x, y: H - 4,
              vx: Math.cos(v) * s, vy: Math.sin(v) * s - 60,
              liv: 0.4 + Math.random() * 0.3, max: 0.7,
              storlek: 2 + Math.random() * 2,
              färg: '#8b93a8'
            });
          }
        } else {
          kombo = 0;
        }
      }
    }
  }

  function startaSpel() {
    tillstånd = 'spelar';
    fallande = [];
    partiklar = [];
    texter = [];
    spawnTid = 0.4;
    tidKvar = RUND_TID;
    poäng = 0;
    kombo = 0;
    bästaKombo = 0;
    fångade = 0;
    liv = 3;
    skakTid = 0;
    blixt = 0;
    korg.x = W / 2;
    korg.målX = W / 2;
    startSkärm.classList.add('dold');
    slutSkärm.classList.add('dold');
  }

  function slutSpel(orsak) {
    tillstånd = 'slut';
    fallande = [];
    slutRubrik.textContent = orsak === 'tid' ? 'Tiden är slut!' : 'Korgen fick tre stenar!';
    slutPoäng.innerHTML = 'Du fick <b>' + poäng + '</b> poäng';
    slutAntal.innerHTML = 'Stjärnor fångade: <b>' + fångade + '</b>';
    slutKombo.innerHTML = 'Bästa kombo: <b>x' + Math.max(1, bästaKombo) + '</b>';
    let omdöme;
    if (poäng >= 700) omdöme = 'Otroligt! Du är en riktig stjärnfångare!';
    else if (poäng >= 400) omdöme = 'Strålande fångat!';
    else if (poäng >= 150) omdöme = 'Bra jobbat!';
    else if (poäng > 0) omdöme = 'En bra början — försök igen!';
    else omdöme = 'Inga stjärnor den här gången. Försök igen!';
    slutOmdöme.textContent = omdöme;
    slutSkärm.classList.remove('dold');
  }

  let senaste = -1;
  function loop(ts) {
    if (senaste < 0) senaste = ts;
    const dt = Math.min(0.05, (ts - senaste) / 1000);
    senaste = ts;
    const tid = ts / 1000;

    if (tillstånd === 'spelar') uppdatera(dt);

    skakTid = Math.max(0, skakTid - dt);
    blixt = Math.max(0, blixt - dt * 1.4);

    dekorTid -= dt;
    if (dekorTid <= 0) {
      dekorTid = 5 + Math.random() * 7;
      dekor = {
        x: W * (0.2 + Math.random() * 0.7),
        y: H * (0.05 + Math.random() * 0.2),
        vx: -(180 + Math.random() * 220),
        vy: 130 + Math.random() * 130,
        liv: 1
      };
    }
    if (dekor) {
      dekor.x += dekor.vx * dt;
      dekor.y += dekor.vy * dt;
      dekor.liv -= dt * 1.1;
      if (dekor.liv <= 0) dekor = null;
    }

    for (let i = partiklar.length - 1; i >= 0; i--) {
      const p = partiklar[i];
      p.liv -= dt;
      if (p.liv <= 0) { partiklar.splice(i, 1); continue; }
      p.vy += 520 * dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
    }
    for (let i = texter.length - 1; i >= 0; i--) {
      const t = texter[i];
      t.liv -= dt * 1.1;
      t.y -= 44 * dt;
      if (t.liv <= 0) texter.splice(i, 1);
    }

    rita(tid);
    requestAnimationFrame(loop);
  }

  function sättMålX(x) {
    korg.målX = Math.max(korg.w / 2, Math.min(W - korg.w / 2, x));
  }
  window.addEventListener('pointerdown', (e) => sättMålX(e.clientX));
  window.addEventListener('pointermove', (e) => sättMålX(e.clientX));
  canvas.addEventListener('touchstart', (e) => e.preventDefault(), { passive: false });
  canvas.addEventListener('touchmove', (e) => e.preventDefault(), { passive: false });
  canvas.addEventListener('contextmenu', (e) => e.preventDefault());

  window.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') tangenter.vänster = true;
    else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') tangenter.höger = true;
    else if ((e.key === 'Enter' || e.key === ' ') && tillstånd !== 'spelar') {
      e.preventDefault();
      startaSpel();
    }
  });
  window.addEventListener('keyup', (e) => {
    if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') tangenter.vänster = false;
    if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') tangenter.höger = false;
  });

  startKnapp.addEventListener('click', startaSpel);
  igenKnapp.addEventListener('click', startaSpel);
  window.addEventListener('resize', anpassa);

  anpassa();
  korg.x = W / 2;
  korg.målX = W / 2;
  requestAnimationFrame(loop);
})();
