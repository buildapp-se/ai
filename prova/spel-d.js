
(function () {
  "use strict";

  var el = function (id) { return document.getElementById(id); };
  var duk = el("duk"), c = duk.getContext("2d");
  var bakgrund = document.createElement("canvas");
  var lugnt = window.matchMedia("(prefers-reduced-motion: reduce)");

  var SPELTID = 60, REGNTID = 10, STEG = 6, MAXGANGER = 5;
  var TYPSNITT = 'ui-rounded, "Avenir Next", "Segoe UI", system-ui, sans-serif';

  // Spelplanen räknas i egna enheter så att spelet blir likadant på alla skärmar.
  var bredd = 0, hojd = 0, tathet = 1, skala = 1, W = 400, H = 700, kantX = 0;

  var lage = "start";
  var saker = [], gnistor = [], texter = [], himmel = [];
  var luva = { x: 200, mal: 200, fart: 0, tryck: 0, skak: 0, lutning: 0 };
  var knappar = { v: false, h: false };
  var aktivPekare = null;
  var tid, poang, stege, rad, flest, fangade, nastaStjarna, nastaSno, senasteX, regnar, banderoll;
  var bast = 0, klocka = 0, forra = 0;

  function slump(a, b) { return a + Math.random() * (b - a); }
  function klam(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function luvaY() { return H - 138; }
  function ganger() { return Math.min(MAXGANGER, 1 + Math.floor(stege / STEG)); }

  function nollstall() {
    tid = 0; poang = 0; stege = 0; rad = 0; flest = 0; fangade = 0;
    nastaStjarna = 0.2; nastaSno = 7; senasteX = W / 2;
    regnar = false; banderoll = 0;
    saker = []; gnistor = []; texter = [];
    himmel = [];
    for (var i = 0; i < 45; i++) laggTillHimmel(false);
    luva.x = luva.mal = W / 2;
    luva.fart = luva.tryck = luva.skak = luva.lutning = 0;
    knappar.v = knappar.h = false;
    aktivPekare = null;
  }

  function laggTillHimmel(ny) {
    himmel.push({
      x: Math.random(), y: Math.pow(Math.random(), 1.3) * 0.68,
      r: ny ? slump(1.3, 2.4) : slump(0.6, 1.3),
      fas: slump(0, 6.3), gul: ny
    });
  }

  /* ---------- Storlek och bakgrund ---------- */

  function anpassa() {
    var gamlaW = W, gamlaH = H;
    bredd = window.innerWidth;
    hojd = window.innerHeight;
    if (!bredd || !hojd) return;
    tathet = Math.min(window.devicePixelRatio || 1, 2);
    duk.width = Math.round(bredd * tathet);
    duk.height = Math.round(hojd * tathet);
    skala = Math.min(hojd / 700, bredd / 300);
    W = Math.min(bredd / skala, 620);
    H = hojd / skala;
    kantX = (bredd - W * skala) / 2;
    var fx = W / gamlaW, fy = H / gamlaH;
    [saker, gnistor, texter].forEach(function (lista) {
      lista.forEach(function (o) { o.x *= fx; o.y *= fy; });
    });
    luva.x *= fx; luva.mal *= fx;
    if (senasteX) senasteX *= fx;
    malaBakgrund();
  }

  function gran(b, x, y, h, farg) {
    b.fillStyle = farg;
    for (var i = 0; i < 4; i++) {
      var topp = y - h + i * h * 0.2;
      var bas = topp + h * 0.38;
      var halv = h * (0.11 + i * 0.055);
      b.beginPath();
      b.moveTo(x, topp);
      b.lineTo(x + halv, bas);
      b.quadraticCurveTo(x, bas - h * 0.05, x - halv, bas);
      b.closePath();
      b.fill();
    }
  }

  function malaBakgrund() {
    bakgrund.width = duk.width;
    bakgrund.height = duk.height;
    var b = bakgrund.getContext("2d");
    b.setTransform(tathet * skala, 0, 0, tathet * skala, 0, 0);
    var B = bredd / skala, mark = H - 78;
    var fro = 7;
    function fast() { fro = (fro * 16807) % 2147483647; return fro / 2147483647; }

    var g = b.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, "#0b1d2b");
    g.addColorStop(0.55, "#14404f");
    g.addColorStop(0.88, "#3d7d80");
    b.fillStyle = g;
    b.fillRect(0, 0, B, H);

    var x;
    for (x = -10; x < B + 30; x += 22 + fast() * 16) gran(b, x, mark + 12, 80 + fast() * 60, "#235661");
    for (x = -20; x < B + 40; x += 38 + fast() * 46) gran(b, x, mark + 20, 100 + fast() * 85, "#12333f");

    // Stugan
    var sx = B * 0.8, sy = mark + 14;
    b.fillStyle = "#6e2a25"; b.fillRect(sx - 25, sy - 28, 50, 30);
    b.fillStyle = "#4b1d1b"; b.fillRect(sx + 9, sy - 53, 8, 18);
    b.fillStyle = "#dce9e8";
    b.beginPath(); b.moveTo(sx - 33, sy - 26); b.lineTo(sx, sy - 51); b.lineTo(sx + 33, sy - 26); b.closePath(); b.fill();
    b.fillStyle = "#ffd98a"; b.fillRect(sx - 15, sy - 19, 11, 11); b.fillRect(sx + 5, sy - 19, 11, 11);

    // Snön
    b.fillStyle = "#c4d9da";
    b.beginPath(); b.moveTo(0, H); b.lineTo(0, mark + 8);
    b.bezierCurveTo(B * 0.3, mark - 14, B * 0.6, mark + 26, B, mark + 6);
    b.lineTo(B, H); b.closePath(); b.fill();
    b.fillStyle = "#eaf2f0";
    b.beginPath(); b.moveTo(0, H); b.lineTo(0, mark + 36);
    b.bezierCurveTo(B * 0.35, mark + 48, B * 0.65, mark + 12, B, mark + 34);
    b.lineTo(B, H); b.closePath(); b.fill();
  }

  /* ---------- Spelets gång ---------- */

  function nySak(typ, x, fart, regn) {
    saker.push({
      typ: typ, x: x, y: -30, fart: fart, regn: regn,
      r: typ === "komet" ? 21 : 17,
      vrid: slump(0, 6.3), snurr: slump(-1.6, 1.6)
    });
  }

  function skapa(dt) {
    var svar = klam(tid / (SPELTID - REGNTID), 0, 1);
    var fart = 230 + 190 * svar;
    nastaStjarna -= dt;
    if (nastaStjarna <= 0) {
      if (regnar) {
        nySak(Math.random() < 0.08 ? "komet" : "stjarna", slump(26, W - 26), slump(380, 470), true);
        nastaStjarna = 0.15;
      } else {
        var paus = 0.82 - 0.38 * svar;
        var rackvidd = 60 + 430 * paus;
        var x = slump(Math.max(28, senasteX - rackvidd), Math.min(W - 28, senasteX + rackvidd));
        var komet = tid > 5 && Math.random() < 0.11;
        nySak(komet ? "komet" : "stjarna", x, fart * (komet ? 1.25 : slump(0.95, 1.05)), false);
        senasteX = x;
        nastaStjarna = paus * slump(0.85, 1.15);
      }
    }
    if (!regnar) {
      nastaSno -= dt;
      if (nastaSno <= 0) {
        var sx = slump(28, W - 28);
        if (Math.abs(sx - senasteX) < 75) sx = senasteX < W / 2 ? senasteX + 95 : senasteX - 95;
        nySak("sno", klam(sx, 28, W - 28), fart * 0.92, false);
        nastaSno = (2.3 - 1.1 * svar) * slump(0.8, 1.2);
      }
    }
  }

  function gnistra(x, y, farg, antal) {
    if (lugnt.matches) antal = Math.ceil(antal / 3);
    for (var i = 0; i < antal; i++) {
      var v = slump(-Math.PI, 0), f = slump(60, 230);
      gnistor.push({ x: x, y: y, vx: Math.cos(v) * f, vy: Math.sin(v) * f, liv: 1, r: slump(1.5, 4), farg: farg });
    }
  }

  function skriv(x, y, text, farg, storlek) {
    texter.push({ x: klam(x, 30, W - 30), y: y, text: text, farg: farg, storlek: storlek, liv: 1 });
  }

  function fanga(o) {
    var y = luvaY();
    if (o.typ === "sno") {
      poang = Math.max(0, poang - 5);
      stege = 0; rad = 0;
      luva.skak = 1;
      gnistra(o.x, y, "#eef4f1", 16);
      skriv(o.x, y - 24, "−5", "#ffffff", 28);
      return;
    }
    var fore = ganger();
    stege++; rad++; fangade++;
    flest = Math.max(flest, rad);
    var vinst = (o.typ === "komet" ? 5 : 1) * ganger();
    poang += vinst;
    luva.tryck = 1;
    laggTillHimmel(true);
    var farg = o.typ === "komet" ? "#ff9d4d" : "#ffd34d";
    gnistra(o.x, y, farg, o.typ === "komet" ? 18 : 8);
    skriv(o.x, y - 24, "+" + vinst, farg, o.typ === "komet" ? 34 : 24);
    if (ganger() > fore) skriv(luva.x, y - 66, "×" + ganger() + "!", "#ffffff", 34);
  }

  function missa(o) {
    gnistra(o.x, o.y, "#ffffff", 5);
    if (o.typ === "sno" || o.regn) return;
    rad = 0;
    stege = Math.max(0, (ganger() - 2) * STEG);
  }

  function flyttaLuva(dt) {
    var fore = luva.x;
    var hall = (knappar.h ? 1 : 0) - (knappar.v ? 1 : 0);
    if (hall !== 0 || Math.abs(luva.fart) > 8) {
      luva.fart += (hall * 700 - luva.fart) * (1 - Math.exp(-dt * 16));
      luva.x += luva.fart * dt;
      luva.mal = luva.x;
    } else {
      luva.fart = 0;
      luva.x += (luva.mal - luva.x) * (1 - Math.exp(-dt * 24));
    }
    var x = klam(luva.x, 44, W - 44);
    if (x !== luva.x) { luva.x = x; luva.fart = 0; luva.mal = klam(luva.mal, 44, W - 44); }
    var lut = klam((luva.x - fore) / Math.max(dt, 0.001) / 3200, -0.22, 0.22);
    luva.lutning += (lut - luva.lutning) * (1 - Math.exp(-dt * 14));
    luva.tryck = Math.max(0, luva.tryck - dt * 6);
    luva.skak = Math.max(0, luva.skak - dt * 2.6);
  }

  function uppdatera(dt) {
    tid += dt;
    if (!regnar && tid >= SPELTID - REGNTID) {
      regnar = true; banderoll = 2.2; nastaStjarna = 0;
      saga("Stjärnregn! Tio sekunder kvar.");
    }
    banderoll = Math.max(0, banderoll - dt);
    skapa(dt);
    flyttaLuva(dt);

    var y = luvaY();
    saker = saker.filter(function (o) {
      var foreY = o.y;
      o.y += o.fart * dt;
      o.vrid += o.snurr * dt;
      var halv = o.typ === "sno" ? 40 : 46 + o.r * 0.45;
      if (o.y >= y - 4 && foreY <= y + 26 && Math.abs(o.x - luva.x) < halv) { fanga(o); return false; }
      if (o.y > H - 48) { missa(o); return false; }
      return true;
    });
    if (tid >= SPELTID) avsluta();
  }

  function effekter(dt) {
    gnistor = gnistor.filter(function (p) {
      p.vy += 520 * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.liv -= dt * 1.8;
      return p.liv > 0;
    });
    texter = texter.filter(function (t) {
      t.y -= 60 * dt; t.liv -= dt * 1.35;
      return t.liv > 0;
    });
  }

  /* ---------- Ritning ---------- */

  function stjarna(x, y, r, vrid, farg) {
    c.save();
    c.translate(x, y); c.rotate(vrid);
    c.beginPath();
    for (var i = 0; i < 10; i++) {
      var a = -Math.PI / 2 + i * Math.PI / 5, d = i % 2 ? r * 0.5 : r;
      c.lineTo(Math.cos(a) * d, Math.sin(a) * d);
    }
    c.closePath();
    c.fillStyle = c.strokeStyle = farg;
    c.lineJoin = "round"; c.lineWidth = r * 0.28;
    c.stroke(); c.fill();
    c.restore();
  }

  function ritaSak(o) {
    if (o.typ === "sno") {
      c.fillStyle = "#dfeaf0";
      c.beginPath(); c.arc(o.x, o.y, o.r, 0, 6.3); c.fill();
      c.fillStyle = "#9fb9c8";
      c.beginPath();
      c.arc(o.x, o.y, o.r, 0.3, Math.PI - 0.3);
      c.quadraticCurveTo(o.x, o.y + o.r * 0.9, o.x + o.r * 0.95, o.y + o.r * 0.3);
      c.fill();
      return;
    }
    var komet = o.typ === "komet";
    if (komet) {
      var g = c.createLinearGradient(0, o.y - 95, 0, o.y);
      g.addColorStop(0, "rgba(255,157,77,0)");
      g.addColorStop(1, "rgba(255,157,77,.7)");
      c.fillStyle = g;
      c.beginPath(); c.moveTo(o.x - 15, o.y); c.lineTo(o.x, o.y - 95); c.lineTo(o.x + 15, o.y); c.fill();
    }
    c.fillStyle = komet ? "rgba(255,157,77,.18)" : "rgba(255,211,77,.15)";
    c.beginPath(); c.arc(o.x, o.y, o.r * 1.7, 0, 6.3); c.fill();
    stjarna(o.x, o.y, o.r, o.vrid, komet ? "#ff9d4d" : "#ffd34d");
  }

  function luvaLage() {
    var skak = lugnt.matches ? 0 : Math.sin(klocka * 55) * luva.skak * 7;
    c.translate(luva.x + skak, luvaY());
    c.rotate(luva.lutning);
    c.scale(1 + luva.tryck * 0.08, 1 - luva.tryck * 0.1);
  }

  function ritaLuvaBak() {
    c.save(); luvaLage();
    c.fillStyle = "#6b1f19";
    c.beginPath(); c.ellipse(0, 0, 48, 10, 0, 0, 6.3); c.fill();
    c.restore();
  }

  function ritaLuvaFram() {
    c.save(); luvaLage();
    var i;
    // Tofsen
    c.fillStyle = "#f6efe2";
    for (i = 0; i < 9; i++) {
      var a = i / 9 * Math.PI * 2;
      c.beginPath(); c.arc(Math.cos(a) * 8, 73 + Math.sin(a) * 8, 6.5, 0, 6.3); c.fill();
    }
    c.beginPath(); c.arc(0, 73, 10, 0, 6.3); c.fill();
    // Mössan
    c.save();
    c.beginPath();
    c.moveTo(-45, 12);
    c.bezierCurveTo(-44, 48, -24, 67, 0, 67);
    c.bezierCurveTo(24, 67, 44, 48, 45, 12);
    c.closePath();
    c.fillStyle = "#d2432f"; c.fill();
    c.clip();
    c.strokeStyle = "#f6efe2"; c.lineWidth = 4; c.lineJoin = "miter";
    c.beginPath();
    for (i = -6; i <= 6; i++) c.lineTo(i * 9, i % 2 ? 34 : 43);
    c.stroke();
    c.restore();
    // Kanten
    c.beginPath();
    c.moveTo(-49, 0);
    c.quadraticCurveTo(0, 19, 49, 0);
    c.lineTo(47, 19);
    c.quadraticCurveTo(0, 37, -47, 19);
    c.closePath();
    c.fillStyle = "#ee6a51"; c.fill();
    c.strokeStyle = "rgba(107,31,25,.35)"; c.lineWidth = 2;
    c.beginPath();
    for (i = -4; i <= 4; i++) {
      var ned = 9 * (1 - (i * i) / 25);
      c.moveTo(i * 10, 3 + ned); c.lineTo(i * 9.8, 17 + ned);
    }
    c.stroke();
    c.restore();
  }

  function rita() {
    c.setTransform(1, 0, 0, 1, 0, 0);
    c.drawImage(bakgrund, 0, 0);
    c.setTransform(tathet, 0, 0, tathet, 0, 0);
    himmel.forEach(function (s) {
      c.globalAlpha = lugnt.matches ? 0.65 : 0.6 + 0.3 * Math.sin(klocka * 1.6 + s.fas);
      c.fillStyle = s.gul ? "#ffe9a8" : "#ffffff";
      c.beginPath(); c.arc(s.x * bredd, s.y * hojd, s.r, 0, 6.3); c.fill();
    });
    c.globalAlpha = 1;

    var k = tathet * skala;
    c.setTransform(k, 0, 0, k, kantX * tathet, 0);
    ritaLuvaBak();
    saker.forEach(ritaSak);
    ritaLuvaFram();

    gnistor.forEach(function (p) {
      c.globalAlpha = klam(p.liv, 0, 1);
      c.fillStyle = p.farg;
      c.beginPath(); c.arc(p.x, p.y, p.r, 0, 6.3); c.fill();
    });
    c.textAlign = "center"; c.lineJoin = "round";
    texter.forEach(function (t) {
      c.globalAlpha = klam(t.liv * 1.6, 0, 1);
      c.font = "800 " + t.storlek + "px " + TYPSNITT;
      c.strokeStyle = "rgba(11,29,43,.8)"; c.lineWidth = 5;
      c.strokeText(t.text, t.x, t.y);
      c.fillStyle = t.farg; c.fillText(t.text, t.x, t.y);
    });
    if (banderoll > 0 && lage !== "slut") {
      c.globalAlpha = klam(banderoll * 2, 0, 1);
      c.font = "800 46px " + TYPSNITT;
      c.strokeStyle = "rgba(11,29,43,.85)"; c.lineWidth = 9;
      c.strokeText("Stjärnregn!", W / 2, H * 0.36);
      c.fillStyle = "#ffd34d"; c.fillText("Stjärnregn!", W / 2, H * 0.36);
    }
    c.globalAlpha = 1;
  }

  function satt(id, text) {
    var e = el(id);
    if (e.textContent !== text) e.textContent = text;
  }

  function visaMatare() {
    var kvar = Math.max(0, Math.ceil(SPELTID - tid));
    satt("poang", String(poang));
    satt("tid", String(kvar));
    satt("ganger", "×" + ganger());
    el("tid").classList.toggle("brattom", kvar <= REGNTID);
    el("ganger").classList.toggle("pa", ganger() > 1);
  }

  function saga(text) { el("besked").textContent = text; }

  /* ---------- Skärmar ---------- */

  function visa(skarm) {
    ["startskarm", "pausskarm", "slutskarm"].forEach(function (id) { el(id).hidden = id !== skarm; });
  }

  function starta() {
    nollstall();
    lage = "spelar";
    visa(null);
    el("matare").hidden = false;
    el("pausknapp").hidden = false;
    visaMatare();
    saga("Spelet har börjat.");
  }

  function pausa() {
    if (lage !== "spelar") return;
    lage = "paus";
    knappar.v = knappar.h = false;
    visa("pausskarm");
    el("pausknapp").hidden = true;
    el("fortsattknapp").focus();
  }

  function fortsatt() {
    if (lage !== "paus") return;
    lage = "spelar";
    visa(null);
    el("pausknapp").hidden = false;
  }

  function avsluta() {
    lage = "slut";
    saker.forEach(function (o) { gnistra(o.x, o.y, "#ffd34d", 3); });
    saker = [];
    var rekord = bast > 0 && poang > bast;
    bast = Math.max(bast, poang);
    var omdome =
      poang < 80 ? "En lugn kväll under stjärnorna. Prova en gång till!" :
      poang < 220 ? "Fint fångat! Luvan är halvfull." :
      poang < 420 ? "Riktigt bra! Luvan svämmar nästan över." :
      "Otroligt! Du tömde nästan hela himlen.";
    if (rekord) omdome = "Nytt rekord! " + omdome;
    satt("slutpoang", String(poang));
    satt("omdome", omdome);
    satt("fangade", String(fangade));
    satt("flest", String(flest));
    satt("bast", String(bast));
    el("matare").hidden = true;
    visa("slutskarm");
    saga("Tiden är ute. Du fick " + poang + " poäng.");
    // Kort spärr så att ingen råkar starta om mitt i en rörelse.
    var knapp = el("igenknapp");
    knapp.disabled = true;
    setTimeout(function () {
      knapp.disabled = false;
      if (lage === "slut") knapp.focus({ preventScroll: true });
    }, 600);
  }

  /* ---------- Styrning ---------- */

  function styrTill(e) {
    if (lage !== "spelar") return;
    luva.fart = 0;
    luva.mal = klam((e.clientX - kantX) / skala, 44, W - 44);
  }

  window.addEventListener("pointerdown", function (e) {
    if (e.target.closest && e.target.closest("button")) return;
    aktivPekare = e.pointerId;
    styrTill(e);
  });
  window.addEventListener("pointermove", function (e) {
    if (e.pointerType === "mouse" || e.pointerId === aktivPekare) styrTill(e);
  });
  function slappPekare(e) { if (e.pointerId === aktivPekare) aktivPekare = null; }
  window.addEventListener("pointerup", slappPekare);
  window.addEventListener("pointercancel", slappPekare);
  duk.addEventListener("contextmenu", function (e) { e.preventDefault(); });

  function riktning(e) {
    var k = e.key.toLowerCase();
    if (k === "arrowleft" || k === "a") return "v";
    if (k === "arrowright" || k === "d") return "h";
    return null;
  }

  window.addEventListener("keydown", function (e) {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    var r = riktning(e);
    if (r && lage === "spelar") {
      knappar[r] = true;
      e.preventDefault();
    } else if ((e.key === "Escape" || e.key.toLowerCase() === "p") && !e.repeat) {
      if (lage === "spelar") pausa(); else fortsatt();
    }
  });
  window.addEventListener("keyup", function (e) {
    var r = riktning(e);
    if (r) knappar[r] = false;
  });
  window.addEventListener("blur", function () { knappar.v = knappar.h = false; });
  document.addEventListener("visibilitychange", function () { if (document.hidden) pausa(); });
  window.addEventListener("resize", anpassa);

  el("startknapp").addEventListener("click", starta);
  el("igenknapp").addEventListener("click", starta);
  el("omstartknapp").addEventListener("click", starta);
  el("fortsattknapp").addEventListener("click", fortsatt);
  el("pausknapp").addEventListener("click", pausa);

  /* ---------- Igång ---------- */

  function bild(nu) {
    var dt = Math.min(0.05, Math.max(0, (nu - forra) / 1000));
    forra = nu;
    if (lage !== "paus") {
      klocka += dt;
      if (lage === "spelar") {
        uppdatera(dt);
        visaMatare();
      }
      effekter(dt);
    }
    rita();
    requestAnimationFrame(bild);
  }

  anpassa();
  nollstall();
  el("startknapp").focus({ preventScroll: true });
  requestAnimationFrame(function (nu) { forra = nu; bild(nu); });
})();
