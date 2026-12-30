
    (() => {
      const RUNDANS_TID = 60;
      const MAX_LIV = 3;
      const MAGNET_VARAKTIGHET = 5.2;

      const spelyta = document.getElementById('spelyta');
      const duk = document.getElementById('duk');
      const ctx = duk.getContext('2d');

      const poangEl = document.getElementById('poang-varde');
      const svitEl = document.getElementById('svit-varde');
      const tidEl = document.getElementById('tid-varde');
      const livListaEl = document.getElementById('liv-lista');
      const livHjartan = Array.from(livListaEl.querySelectorAll('.liv-hjarta'));
      const magnetRadEl = document.getElementById('magnet-rad');
      const magnetStapelEl = document.getElementById('magnet-stapel');

      const startVy = document.getElementById('start-vy');
      const slutVy = document.getElementById('slut-vy');
      const startKnapp = document.getElementById('start-knapp');
      const borjaOmKnapp = document.getElementById('borja-om-knapp');

      const slutOmdomeEl = document.getElementById('slut-omdome');
      const slutRubrikEl = document.getElementById('slut-rubrik');
      const slutBeskrivningEl = document.getElementById('slut-beskrivning');
      const slutPoangEl = document.getElementById('slut-poang');
      const slutFangadeEl = document.getElementById('slut-fangade');
      const slutSvitEl = document.getElementById('slut-svit');
      const slutStjarnskottEl = document.getElementById('slut-stjarnskott');

      const minskaRorelseFraga = window.matchMedia
        ? window.matchMedia('(prefers-reduced-motion: reduce)')
        : { matches: false };

      let bredd = 400;
      let hojd = 700;
      let dpr = 1;

      let lage = 'start';
      let poang = 0;
      let tidKvar = RUNDANS_TID;
      let liv = MAX_LIV;
      let svitAntal = 0;
      let bastaSvit = 0;
      let fangadeAntal = 0;
      let stjarnskottFangade = 0;
      let magnetTid = 0;
      let skyddsTid = 0;
      let skakTid = 0;
      let slutspurtVisad = false;

      let nastaStjarnaOm = 0.35;
      let nastaMeteorOm = 3.6;
      let nastaSpecialOm = 8.5;
      let senasteStjarnaX = 0.5;

      let regnFasEttKlar = false;
      let regnFasTvaKlar = false;
      let regnTidKvar = 0;
      let regnNastaGnista = 0;
      let regnBasFas = 0;

      const korg = {
        x: 200,
        y: 620,
        bredd: 76,
        hojd: 28,
        vx: 0,
        lutning: 0,
        studs: 0
      };

      let styrLage = 'pekare';
      let pekareMalX = 200;
      let senastePekareKlientX = null;
      let aktivPekareId = null;

      const tangenter = {
        vanster: false,
        hoger: false,
        spurt: false
      };

      let bakgrundsStjarnor = [];
      let bergstoppar = [];
      let objekt = [];
      let partiklar = [];
      let texter = [];
      let himmelBanner = null;
      let poangPulsTimeout = null;
      let fokusTimeout = null;

      function formateraTal(tal) {
        return Math.round(tal)
          .toString()
          .replace(/\B(?=(\d{3})+(?!\d))/g, '\u00a0');
      }

      function begransa(varde, min, max) {
        return Math.max(min, Math.min(max, varde));
      }

      function slumpa(min, max) {
        return min + Math.random() * (max - min);
      }

      function hamtaMultiplikator(svit) {
        if (svit >= 15) return 5;
        if (svit >= 10) return 4;
        if (svit >= 6) return 3;
        if (svit >= 3) return 2;
        return 1;
      }

      function byggBakgrund() {
        const antal = minskaRorelseFraga.matches ? 38 : 68;
        bakgrundsStjarnor = [];
        for (let i = 0; i < antal; i++) {
          bakgrundsStjarnor.push({
            xAndel: Math.random(),
            yAndel: Math.random() * 0.88,
            radie: slumpa(0.7, 2.1),
            fas: slumpa(0, Math.PI * 2),
            hastighet: slumpa(1.1, 3.2),
            nyans: Math.random() < 0.25 ? '#bae6fd' : (Math.random() < 0.35 ? '#fef08a' : '#f8fafc')
          });
        }

        bergstoppar = [];
        const steg = 14;
        for (let i = 0; i <= steg; i++) {
          const andel = i / steg;
          const bas = 0.035 + 0.025 * Math.sin(andel * Math.PI * 2.4 + 0.6) + 0.016 * Math.cos(andel * Math.PI * 5.2);
          bergstoppar.push({ xAndel: andel, hojdAndel: Math.max(0.018, bas) });
        }
      }

      function uppdateraStorlek() {
        const rekt = spelyta.getBoundingClientRect();
        const nyBredd = Math.max(280, rekt.width);
        const nyHojd = Math.max(320, rekt.height);
        const xAndel = bredd > 0 ? korg.x / bredd : 0.5;
        const malAndel = bredd > 0 ? pekareMalX / bredd : 0.5;

        for (let i = 0; i < objekt.length; i++) {
          objekt[i].x = (objekt[i].x / bredd) * nyBredd;
          objekt[i].y = (objekt[i].y / hojd) * nyHojd;
        }

        bredd = nyBredd;
        hojd = nyHojd;
        dpr = Math.min(window.devicePixelRatio || 1, 2.5);

        duk.width = Math.round(bredd * dpr);
        duk.height = Math.round(hojd * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        korg.bredd = begransa(bredd * 0.175, 58, 108);
        korg.hojd = begransa(korg.bredd * 0.35, 22, 36);
        korg.y = hojd - Math.max(58, Math.min(104, hojd * 0.115));

        const halv = korg.bredd * 0.5 + 8;
        korg.x = begransa(xAndel * bredd, halv, bredd - halv);
        pekareMalX = begransa(malAndel * bredd, halv, bredd - halv);
      }

      function uppdateraHud(poangHoppa) {
        poangEl.textContent = formateraTal(poang);
        if (poangHoppa) {
          poangEl.classList.add('puls');
          if (poangPulsTimeout) clearTimeout(poangPulsTimeout);
          poangPulsTimeout = setTimeout(() => {
            poangEl.classList.remove('puls');
          }, 150);
        }

        const mult = hamtaMultiplikator(svitAntal);
        svitEl.textContent = '×' + mult;
        svitEl.classList.toggle('svit-aktiv', mult >= 2 && mult < 4);
        svitEl.classList.toggle('svit-hog', mult >= 4);

        const sekunderVisas = lage === 'start' ? RUNDANS_TID : Math.max(0, Math.ceil(tidKvar));
        tidEl.textContent = sekunderVisas + ' s';
        tidEl.classList.toggle('tid-varning', lage === 'spelar' && tidKvar <= 10 && tidKvar > 0);

        livListaEl.setAttribute('aria-label', liv + ' av ' + MAX_LIV + ' liv kvar');
        for (let i = 0; i < livHjartan.length; i++) {
          const aktiv = i < liv;
          livHjartan[i].classList.toggle('aktiv', aktiv);
          livHjartan[i].classList.toggle('forlorad', !aktiv);
        }

        if (lage === 'spelar' && magnetTid > 0) {
          magnetRadEl.hidden = false;
          const andel = begransa(magnetTid / MAGNET_VARAKTIGHET, 0, 1);
          magnetStapelEl.style.transform = 'scaleX(' + andel.toFixed(3) + ')';
        } else {
          magnetRadEl.hidden = true;
        }
      }

      function visaHimmelBanner(rubrik, undertitel, farg) {
        himmelBanner = {
          rubrik,
          undertitel,
          farg: farg || '#fde047',
          tid: 0,
          maxTid: 2.3
        };
      }

      function laggTillFlytText(x, y, text, farg, storlek) {
        texter.push({
          x: begransa(x, 46, bredd - 46),
          y,
          vy: -hojd * 0.095,
          text,
          farg,
          storlek: storlek || 18,
          liv: 0.9,
          maxLiv: 0.9
        });
      }

      function skapaGnistor(x, y, farg, antal, fartSkala) {
        const mangd = minskaRorelseFraga.matches ? Math.ceil(antal * 0.45) : antal;
        const skala = fartSkala || 1;
        for (let i = 0; i < mangd; i++) {
          const vinkel = slumpa(0, Math.PI * 2);
          const fart = slumpa(45, 190) * skala;
          partiklar.push({
            x,
            y,
            vx: Math.cos(vinkel) * fart,
            vy: Math.sin(vinkel) * fart - 30,
            radie: slumpa(1.8, 4.4),
            farg,
            liv: slumpa(0.35, 0.72),
            maxLiv: 0.72,
            stjarna: i % 3 === 0
          });
        }
      }

      function enhetSkala() {
        return begransa(Math.min(bredd, hojd) / 430, 0.78, 1.28);
      }

      function skapaStjarna(typ, valfriX) {
        const skala = enhetSkala();
        const marginal = Math.max(26, korg.bredd * 0.48);
        const speladTid = RUNDANS_TID - tidKvar;
        const svarighetsFaktor = 1 + 0.36 * begransa(speladTid / RUNDANS_TID, 0, 1);

        let x = valfriX;
        if (typeof x !== 'number') {
          const maxSteg = bredd * 0.56;
          const forslag = slumpa(marginal, bredd - marginal);
          const forraX = senasteStjarnaX * bredd;
          x = begransa(forraX + begransa(forslag - forraX, -maxSteg, maxSteg), marginal, bredd - marginal);
        }
        senasteStjarnaX = x / bredd;

        let radie = 15 * skala;
        let vy = hojd * slumpa(0.33, 0.43) * svarighetsFaktor;
        let vx = slumpa(-18, 18);

        if (typ === 'stjarnskott') {
          radie = 13.5 * skala;
          vy = hojd * slumpa(0.47, 0.57) * Math.min(1.25, svarighetsFaktor);
          const riktning = x < bredd * 0.5 ? 1 : -1;
          vx = riktning * bredd * slumpa(0.11, 0.22);
        } else if (typ === 'regn') {
          radie = 11.5 * skala;
          vy = hojd * 0.46;
          vx = 0;
        } else if (typ === 'magnet' || typ === 'hjarta') {
          radie = 16 * skala;
          vy = hojd * 0.34;
          vx = slumpa(-22, 22);
        }

        objekt.push({
          typ,
          x,
          y: -radie * 1.6,
          vx,
          vy,
          radie,
          vinkel: slumpa(0, Math.PI * 2),
          snurr: slumpa(-2.8, 2.8),
          puls: slumpa(0, Math.PI * 2),
          sparTimer: 0
        });
      }

      function skapaMeteor() {
        const skala = enhetSkala();
        const radie = 17.5 * skala;
        const marginal = Math.max(28, radie + 12);
        const speladTid = RUNDANS_TID - tidKvar;
        const svarighetsFaktor = 1 + 0.34 * begransa(speladTid / RUNDANS_TID, 0, 1);

        let bastaX = slumpa(marginal, bredd - marginal);
        for (let forsok = 0; forsok < 6; forsok++) {
          const kandidat = forsok === 0 && Math.random() < 0.45
            ? begransa(korg.x + slumpa(-bredd * 0.24, bredd * 0.24), marginal, bredd - marginal)
            : slumpa(marginal, bredd - marginal);

          let krockarMedStjarna = false;
          for (let i = 0; i < objekt.length; i++) {
            const o = objekt[i];
            if (o.y < hojd * 0.32 && Math.abs(o.x - kandidat) < korg.bredd * 1.25) {
              krockarMedStjarna = true;
              break;
            }
          }
          if (!krockarMedStjarna) {
            bastaX = kandidat;
            break;
          }
        }

        const kanter = [];
        const antalHorn = 9;
        for (let i = 0; i < antalHorn; i++) {
          kanter.push(slumpa(0.74, 1.08));
        }

        objekt.push({
          typ: 'meteor',
          x: bastaX,
          y: -hojd * 0.14,
          vx: slumpa(-26, 26),
          vy: hojd * slumpa(0.39, 0.5) * svarighetsFaktor,
          radie,
          vinkel: slumpa(0, Math.PI * 2),
          snurr: slumpa(-2.2, 2.2),
          kanter,
          sparTimer: 0
        });
      }

      function startaSpel() {
        if (fokusTimeout) {
          clearTimeout(fokusTimeout);
          fokusTimeout = null;
        }

        lage = 'spelar';
        poang = 0;
        tidKvar = RUNDANS_TID;
        liv = MAX_LIV;
        svitAntal = 0;
        bastaSvit = 0;
        fangadeAntal = 0;
        stjarnskottFangade = 0;
        magnetTid = 0;
        skyddsTid = 0;
        skakTid = 0;
        slutspurtVisad = false;

        nastaStjarnaOm = 0.25;
        nastaMeteorOm = 4.2;
        nastaSpecialOm = 9.0;
        senasteStjarnaX = 0.5;

        regnFasEttKlar = false;
        regnFasTvaKlar = false;
        regnTidKvar = 0;
        regnNastaGnista = 0;

        objekt = [];
        partiklar = [];
        texter = [];
        himmelBanner = null;

        korg.x = bredd * 0.5;
        korg.vx = 0;
        korg.lutning = 0;
        korg.studs = 0;
        pekareMalX = bredd * 0.5;

        startVy.hidden = true;
        slutVy.hidden = true;
        startKnapp.blur();
        borjaOmKnapp.blur();

        uppdateraHud(false);
      }

      function bedomOmdome(slutPoang) {
        if (slutPoang >= 2200) {
          return {
            titel: 'Nattens väktare',
            text: 'Legendariskt! Hela stjärnhimlen lyser i din korg.'
          };
        }
        if (slutPoang >= 1400) {
          return {
            titel: 'Himmelsmästare',
            text: 'Bländande fotarbete bland stjärnskott och meteorer!'
          };
        }
        if (slutPoang >= 800) {
          return {
            titel: 'Stjärnjägare',
            text: 'Vilken fart! Du höll sviten levande i mörkret.'
          };
        }
        if (slutPoang >= 350) {
          return {
            titel: 'Nattvandrare',
            text: 'Snyggt fångat under kvällshimlen!'
          };
        }
        return {
          titel: 'Stjärnskådare',
          text: 'Natten har bara börjat – fånga ännu fler i nästa runda!'
        };
      }

      function avslutaSpel(orsak) {
        lage = 'slut';
        tangenter.vanster = false;
        tangenter.hoger = false;
        tangenter.spurt = false;
        aktivPekareId = null;

        uppdateraHud(false);

        const omdome = bedomOmdome(poang);
        slutRubrikEl.textContent = orsak === 'liv' ? 'Inga liv kvar!' : 'Tiden är ute!';
        slutOmdomeEl.textContent = omdome.titel;
        slutBeskrivningEl.textContent = omdome.text;
        slutPoangEl.textContent = formateraTal(poang);
        slutFangadeEl.textContent = formateraTal(fangadeAntal);
        slutSvitEl.textContent = formateraTal(bastaSvit);
        slutStjarnskottEl.textContent = formateraTal(stjarnskottFangade);

        slutVy.hidden = false;

        if (fokusTimeout) clearTimeout(fokusTimeout);
        fokusTimeout = setTimeout(() => {
          if (lage === 'slut') {
            borjaOmKnapp.focus();
          }
        }, 320);
      }

      function sattPekareX(klientX, tvinga) {
        const rekt = spelyta.getBoundingClientRect();
        const lokalX = klientX - rekt.left;
        const halv = korg.bredd * 0.5 + 8;

        if (!tvinga && senastePekareKlientX !== null && Math.abs(klientX - senastePekareKlientX) < 4) {
          return;
        }

        senastePekareKlientX = klientX;
        styrLage = 'pekare';
        pekareMalX = begransa(lokalX, halv, bredd - halv);
      }

      function hanteraFangatObjekt(o) {
        korg.studs = 1;

        if (o.typ === 'meteor') {
          if (skyddsTid > 0) return;
          liv = Math.max(0, liv - 1);
          svitAntal = 0;
          skyddsTid = 1.15;
          skakTid = minskaRorelseFraga.matches ? 0 : 0.28;
          skapaGnistor(o.x, o.y, '#fb7185', 22, 1.15);
          skapaGnistor(o.x, o.y, '#f97316', 12, 0.85);
          laggTillFlytText(o.x, korg.y - 26, 'Aj! -1 liv', '#fda4af', 19);
          uppdateraHud(false);

          if (liv <= 0) {
            avslutaSpel('liv');
          }
          return;
        }

        const gammalMult = hamtaMultiplikator(svitAntal);
        svitAntal += 1;
        bastaSvit = Math.max(bastaSvit, svitAntal);
        fangadeAntal += 1;
        const nyMult = hamtaMultiplikator(svitAntal);

        let basPoang = 10;
        let gnistFarg = '#fde047';
        let extraText = '';

        if (o.typ === 'stjarnskott') {
          basPoang = 30;
          stjarnskottFangade += 1;
          gnistFarg = '#67e8f9';
          extraText = 'Stjärnskott! ';
        } else if (o.typ === 'regn') {
          basPoang = 15;
          gnistFarg = '#fcd34d';
        } else if (o.typ === 'magnet') {
          basPoang = 20;
          magnetTid = MAGNET_VARAKTIGHET;
          gnistFarg = '#d8b4fe';
          laggTillFlytText(korg.x, korg.y - 48, 'Stjärnmagnet!', '#e9d5ff', 18);
        } else if (o.typ === 'hjarta') {
          basPoang = 15;
          gnistFarg = '#fda4af';
          if (liv < MAX_LIV) {
            liv += 1;
            laggTillFlytText(korg.x, korg.y - 48, '+1 liv!', '#fda4af', 19);
          }
        }

        const tilldelad = basPoang * nyMult;
        poang += tilldelad;

        skapaGnistor(o.x, korg.y - 6, gnistFarg, o.typ === 'stjarnskott' ? 20 : 14, 1);
        laggTillFlytText(
          o.x,
          korg.y - 24,
          extraText + '+' + tilldelad,
          gnistFarg,
          o.typ === 'stjarnskott' ? 20 : 17
        );

        if (nyMult > gammalMult) {
          const svitRubrik = nyMult === 5 ? 'Maxsvit ×5!' : 'Svit ×' + nyMult + '!';
          laggTillFlytText(korg.x, korg.y - 52, svitRubrik, '#fef08a', 19);
        }

        uppdateraHud(true);
      }

      function uppdateraKorg(dt) {
        const halv = korg.bredd * 0.5 + 8;
        const tidigareX = korg.x;

        if (lage === 'start') {
          const mal = bredd * 0.5 + Math.sin(performance.now() * 0.0014) * (bredd * 0.14);
          korg.x += (mal - korg.x) * Math.min(1, dt * 4);
        } else if (lage === 'spelar') {
          const riktning = (tangenter.hoger ? 1 : 0) - (tangenter.vanster ? 1 : 0);
          if ( styrLage === 'tangentbord' || riktning !== 0 ) {
            if (riktning !== 0) styrLage = 'tangentbord';
            const spurtFaktor = tangenter.spurt ? 1.48 : 1;
            const maxFart = bredd * 1.72 * spurtFaktor;
            const malVx = riktning * maxFart;
            const bromsEllerGas = riktning !== 0 ? 22 : 26;
            korg.vx += (malVx - korg.vx) * (1 - Math.exp(-bromsEllerGas * dt));
            korg.x = begransa(korg.x + korg.vx * dt, halv, bredd - halv);
          } else {
            const foljFaktor = 1 - Math.exp(-30 * dt);
            korg.x = begransa(korg.x + (pekareMalX - korg.x) * foljFaktor, halv, bredd - halv);
            korg.vx = (korg.x - tidigareX) / Math.max(dt, 0.001);
          }
        }

        const faktiskVx = (korg.x - tidigareX) / Math.max(dt, 0.001);
        const malLutning = begransa(faktiskVx / Math.max(bredd * 1.8, 400), -1, 1) * 0.21;
        korg.lutning += (malLutning - korg.lutning) * (1 - Math.exp(-16 * dt));
        korg.studs = Math.max(0, korg.studs - dt * 4.5);
      }

      function uppdateraSpelVagor(dt) {
        const spelad = RUNDANS_TID - tidKvar;

        if (!regnFasEttKlar && spelad >= 18) {
          regnFasEttKlar = true;
          regnTidKvar = 4.5;
          regnNastaGnista = 0.05;
          regnBasFas = slumpa(0, Math.PI * 2);
          visaHimmelBanner('Stjärnregn!', 'Följ det gyllene stråket!', '#fde047');
        } else if (!regnFasTvaKlar && spelad >= 42) {
          regnFasTvaKlar = true;
          regnTidKvar = 4.8;
          regnNastaGnista = 0.05;
          regnBasFas = slumpa(0, Math.PI * 2);
          visaHimmelBanner('Stjärnregn!', 'Fånga så många du kan!', '#fde047');
        }

        if (!slutspurtVisad && tidKvar <= 10) {
          slutspurtVisad = true;
          visaHimmelBanner('Slutspurt!', 'Sista 10 sekunderna!', '#67e8f9');
        }

        if (regnTidKvar > 0) {
          regnTidKvar -= dt;
          regnBasFas += dt * 2.5;
          regnNastaGnista -= dt;
          if (regnNastaGnista <= 0) {
            regnNastaGnista = 0.17;
            const marginal = Math.max(36, korg.bredd * 0.55);
            const amplitud = (bredd * 0.5 - marginal) * 0.86;
            const x = bredd * 0.5 + Math.sin(regnBasFas) * amplitud;
            skapaStjarna('regn', x);
          }
        }

        nastaStjarnaOm -= dt;
        if (nastaStjarnaOm <= 0) {
          const stjarnskottChans = spelad < 10 ? 0.12 : (tidKvar <= 10 ? 0.36 : 0.24);
          const typ = Math.random() < stjarnskottChans ? 'stjarnskott' : 'guld';
          skapaStjarna(typ);

          const basIntervall = tidKvar <= 10
            ? slumpa(0.36, 0.54)
            : slumpa(0.48, 0.78) * (1 - 0.24 * (spelad / RUNDANS_TID));
          nastaStjarnaOm = regnTidKvar > 0 ? basIntervall * 1.45 : basIntervall;
        }

        nastaSpecialOm -= dt;
        if (nastaSpecialOm <= 0) {
          if (liv < MAX_LIV && Math.random() < 0.45) {
            skapaStjarna('hjarta');
          } else {
            skapaStjarna('magnet');
          }
          nastaSpecialOm = slumpa(11.5, 15.5);
        }

        nastaMeteorOm -= dt;
        if (nastaMeteorOm <= 0 && spelad >= 5.5) {
          if (regnTidKvar <= 1.8) {
            skapaMeteor();
          }
          nastaMeteorOm = slumpa(1.9, 3.1) * (1 - 0.3 * (spelad / RUNDANS_TID));
        }
      }

      function uppdateraObjekt(dt) {
        const magnetRadie = Math.max(bredd * 0.44, 185);
        const korgHalv = korg.bredd * 0.5;

        for (let i = objekt.length - 1; i >= 0; i--) {
          const o = objekt[i];

          if (lage === 'spelar' && magnetTid > 0 && o.typ !== 'meteor' && o.y > 0) {
            const dx = korg.x - o.x;
            const dy = (korg.y - 6) - o.y;
            const avstand = Math.hypot(dx, dy);
            if (avstand < magnetRadie && avstand > 4) {
              const styrka = (1 - avstand / magnetRadie) * hojd * 1.55;
              o.x += (dx / avstand) * styrka * dt;
              o.y += (dy / avstand) * styrka * 0.38 * dt;
            }
          }

          o.x += o.vx * dt;
          o.y += o.vy * dt;
          o.vinkel += o.snurr * dt;
          o.puls += dt * 6;

          const sidMarginal = o.radie + 8;
          if (o.x < sidMarginal) {
            o.x = sidMarginal;
            o.vx = Math.abs(o.vx);
          } else if (o.x > bredd - sidMarginal) {
            o.x = bredd - sidMarginal;
            o.vx = -Math.abs(o.vx);
          }

          o.sparTimer -= dt;
          if (o.sparTimer <= 0 && o.y > -10 && !minskaRorelseFraga.matches) {
            o.sparTimer = o.typ === 'stjarnskott' ? 0.035 : 0.075;
            const sparFarg = o.typ === 'meteor'
              ? 'rgba(249, 115, 22, 0.7)'
              : (o.typ === 'stjarnskott' ? '#bae6fd' : '#fef08a');
            partiklar.push({
              x: o.x + slumpa(-4, 4),
              y: o.y - o.radie * 0.4,
              vx: slumpa(-14, 14),
              vy: slumpa(-24, 6),
              radie: o.typ === 'meteor' ? slumpa(2, 4) : slumpa(1.2, 2.5),
              farg: sparFarg,
              liv: 0.28,
              maxLiv: 0.28,
              stjarna: false
            });
          }

          if (lage === 'spelar') {
            const arMeteor = o.typ === 'meteor';
            const horisontellGrans = arMeteor
              ? korgHalv * 0.72 + o.radie * 0.66
              : korgHalv + o.radie * 0.85;
            const vertikalTopp = korg.y - korg.hojd * 0.55 - o.radie * 0.65;
            const vertikalBotten = korg.y + korg.hojd * 0.48;

            if (o.y >= vertikalTopp && o.y <= vertikalBotten && Math.abs(o.x - korg.x) <= horisontellGrans) {
              objekt.splice(i, 1);
              hanteraFangatObjekt(o);
              if (lage !== 'spelar') return;
              continue;
            }
          }

          if (o.y - o.radie > hojd + 24) {
            const missarSvit = lage === 'spelar' && (o.typ === 'guld' || o.typ === 'stjarnskott');
            if (missarSvit && svitAntal > 0) {
              if (svitAntal >= 3) {
                laggTillFlytText(o.x, hojd - 28, 'Sviten bröts', '#94a3b8', 15);
              }
              svitAntal = 0;
              uppdateraHud(false);
            }
            objekt.splice(i, 1);
          }
        }
      }

      function uppdateraEffekter(dt) {
        for (let i = partiklar.length - 1; i >= 0; i--) {
          const p = partiklar[i];
          p.x += p.vx * dt;
          p.y += p.vy * dt;
          p.vy += 170 * dt;
          p.liv -= dt;
          if (p.liv <= 0) {
            partiklar.splice(i, 1);
          }
        }

        for (let i = texter.length - 1; i >= 0; i--) {
          const t = texter[i];
          t.y += t.vy * dt;
          t.vy *= Math.exp(-2.4 * dt);
          t.liv -= dt;
          if (t.liv <= 0) {
            texter.splice(i, 1);
          }
        }

        if (himmelBanner) {
          himmelBanner.tid += dt;
          if (himmelBanner.tid >= himmelBanner.maxTid) {
            himmelBanner = null;
          }
        }
      }

      function uppdatera(dt, nuSek) {
        uppdateraKorg(dt);

        if (lage === 'start') {
          nastaStjarnaOm -= dt;
          if (nastaStjarnaOm <= 0 && objekt.length < 7) {
            skapaStjarna(Math.random() < 0.25 ? 'stjarnskott' : 'guld', slumpa(30, bredd - 30));
            nastaStjarnaOm = 0.85;
          }
          uppdateraObjekt(dt);
          uppdateraEffekter(dt);
          return;
        }

        if (lage === 'spelar') {
          tidKvar = Math.max(0, tidKvar - dt);
          if (magnetTid > 0) magnetTid = Math.max(0, magnetTid - dt);
          if (skyddsTid > 0) skyddsTid = Math.max(0, skyddsTid - dt);
          if (skakTid > 0) skakTid = Math.max(0, skakTid - dt);

          uppdateraSpelVagor(dt);
          uppdateraObjekt(dt);
          uppdateraEffekter(dt);
          uppdateraHud(false);

          if (lage === 'spelar' && tidKvar <= 0) {
            avslutaSpel('tid');
          }
          return;
        }

        uppdateraEffekter(dt);
      }

      function ritaStjarnBana(x, y, uddar, yttreR, inreR, vinkel) {
        ctx.beginPath();
        const steg = Math.PI / uddar;
        for (let i = 0; i < uddar * 2; i++) {
          const r = i % 2 === 0 ? yttreR : inreR;
          const v = vinkel + i * steg - Math.PI * 0.5;
          const px = x + Math.cos(v) * r;
          const py = y + Math.sin(v) * r;
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.closePath();
      }

      function ritaHjartBana(x, y, storlek) {
        const s = storlek;
        ctx.beginPath();
        ctx.moveTo(x, y + s * 0.78);
        ctx.bezierCurveTo(x - s * 1.15, y + s * 0.08, x - s * 0.95, y - s * 0.85, x, y - s * 0.32);
        ctx.bezierCurveTo(x + s * 0.95, y - s * 0.85, x + s * 1.15, y + s * 0.08, x, y + s * 0.78);
        ctx.closePath();
      }

      function ritaHimmel(nuSek) {
        const framsteg = lage === 'spelar' ? begransa((RUNDANS_TID - tidKvar) / RUNDANS_TID, 0, 1) : 0.2;
        const gryning = begransa((framsteg - 0.75) / 0.25, 0, 1);

        const himmelGrad = ctx.createLinearGradient(0, 0, 0, hojd);
        himmelGrad.addColorStop(0, '#050818');
        himmelGrad.addColorStop(0.55, gryning > 0 ? '#161b47' : '#0d1738');
        himmelGrad.addColorStop(1, gryning > 0 ? '#3b1f54' : '#182857');
        ctx.fillStyle = himmelGrad;
        ctx.fillRect(0, 0, bredd, hojd);

        const norrskenStyrka = 0.09 + 0.06 * Math.sin(framsteg * Math.PI);
        for (let band = 0; band < 2; band++) {
          const yBas = hojd * (0.22 + band * 0.11);
          const bandGrad = ctx.createLinearGradient(0, yBas - 45, 0, yBas + 55);
          bandGrad.addColorStop(0, 'rgba(16, 185, 129, 0)');
          bandGrad.addColorStop(
            0.5,
            band === 0
              ? 'rgba(52, 211, 153, ' + norrskenStyrka.toFixed(3) + ')'
              : 'rgba(168, 85, 247, ' + (norrskenStyrka * 0.85).toFixed(3) + ')'
          );
          bandGrad.addColorStop(1, 'rgba(16, 185, 129, 0)');

          ctx.fillStyle = bandGrad;
          ctx.beginPath();
          ctx.moveTo(0, yBas + 60);
          for (let x = 0; x <= bredd + 24; x += 24) {
            const fas = nuSek * (0.45 + band * 0.2) + x * 0.008 + band * 1.9;
            const vagY = yBas + Math.sin(fas) * 20 + Math.cos(fas * 0.6) * 10;
            ctx.lineTo(x, vagY);
          }
          ctx.lineTo(bredd, yBas + 70);
          ctx.lineTo(0, yBas + 70);
          ctx.closePath();
          ctx.fill();
        }

        for (let i = 0; i < bakgrundsStjarnor.length; i++) {
          const s = bakgrundsStjarnor[i];
          const blink = minskaRorelseFraga.matches
            ? 0.65
            : 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(nuSek * s.hastighet + s.fas));
          ctx.globalAlpha = blink;
          ctx.fillStyle = s.nyans;
          ctx.beginPath();
          ctx.arc(s.xAndel * bredd, s.yAndel * hojd, s.radie, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.globalAlpha = 1;

        ctx.fillStyle = '#060a1c';
        ctx.beginPath();
        ctx.moveTo(0, hojd);
        for (let i = 0; i < bergstoppar.length; i++) {
          const p = bergstoppar[i];
          ctx.lineTo(p.xAndel * bredd, hojd - p.hojdAndel * hojd);
        }
        ctx.lineTo(bredd, hojd);
        ctx.closePath();
        ctx.fill();

        ctx.strokeStyle = 'rgba(186, 230, 253, 0.09)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(16, korg.y + korg.hojd * 0.36);
        ctx.lineTo(bredd - 16, korg.y + korg.hojd * 0.36);
        ctx.stroke();
      }

      function ritaMagnetLinjer() {
        if (lage !== 'spelar' || magnetTid <= 0) return;
        const magnetRadie = Math.max(bredd * 0.44, 185);

        ctx.save();
        ctx.strokeStyle = 'rgba(216, 180, 254, 0.32)';
        ctx.lineWidth = 1.6;
        ctx.setLineDash([5, 5]);
        for (let i = 0; i < objekt.length; i++) {
          const o = objekt[i];
          if (o.typ === 'meteor' || o.y < 0) continue;
          const avstand = Math.hypot(korg.x - o.x, korg.y - o.y);
          if (avstand < magnetRadie) {
            ctx.beginPath();
            ctx.moveTo(korg.x, korg.y - 4);
            ctx.quadraticCurveTo((korg.x + o.x) * 0.5, korg.y - 36, o.x, o.y);
            ctx.stroke();
          }
        }
        ctx.restore();
      }

      function ritaObjektLista(nuSek) {
        for (let i = 0; i < objekt.length; i++) {
          const o = objekt[i];

          if (o.typ === 'meteor' && o.y < 6) {
            const varningX = begransa(o.x, 22, bredd - 22);
            const varningY = Math.max(66, hojd * 0.095);
            const blink = 0.55 + 0.45 * Math.sin(nuSek * 18);
            ctx.save();
            ctx.globalAlpha = blink;
            ctx.fillStyle = 'rgba(239, 68, 68, 0.24)';
            ctx.strokeStyle = '#fb7185';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(varningX, varningY - 11);
            ctx.lineTo(varningX + 11, varningY + 9);
            ctx.lineTo(varningX - 11, varningY + 9);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();

            ctx.fillStyle = '#fecdd3';
            ctx.font = '800 12px system-ui, sans-serif';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText('!', varningX, varningY + 2);
            ctx.restore();
            continue;
          }

          ctx.save();

          if (o.typ === 'stjarnskott') {
            const fart = Math.hypot(o.vx, o.vy) || 1;
            const svansX = o.x - (o.vx / fart) * o.radie * 3.8;
            const svansY = o.y - (o.vy / fart) * o.radie * 3.8;
            const svansGrad = ctx.createLinearGradient(o.x, o.y, svansX, svansY);
            svansGrad.addColorStop(0, 'rgba(186, 230, 253, 0.85)');
            svansGrad.addColorStop(1, 'rgba(56, 189, 248, 0)');
            ctx.strokeStyle = svansGrad;
            ctx.lineWidth = o.radie * 0.85;
            ctx.lineCap = 'round';
            ctx.beginPath();
            ctx.moveTo(o.x, o.y);
            ctx.lineTo(svansX, svansY);
            ctx.stroke();

            const glod = ctx.createRadialGradient(o.x, o.y, 1, o.x, o.y, o.radie * 1.9);
            glod.addColorStop(0, 'rgba(224, 242, 254, 0.85)');
            glod.addColorStop(1, 'rgba(56, 189, 248, 0)');
            ctx.fillStyle = glod;
            ctx.beginPath();
            ctx.arc(o.x, o.y, o.radie * 1.9, 0, Math.PI * 2);
            ctx.fill();

            ritaStjarnBana(o.x, o.y, 6, o.radie, o.radie * 0.38, o.vinkel);
            ctx.fillStyle = '#e0f2fe';
            ctx.fill();
            ctx.strokeStyle = '#38bdf8';
            ctx.lineWidth = 1.3;
            ctx.stroke();
          } else if (o.typ === 'magnet') {
            ctx.strokeStyle = 'rgba(216, 180, 254, 0.78)';
            ctx.lineWidth = 1.8;
            ctx.setLineDash([4, 4]);
            ctx.beginPath();
            ctx.arc(o.x, o.y, o.radie * 1.32, nuSek * 2, nuSek * 2 + Math.PI * 2);
            ctx.stroke();
            ctx.setLineDash([]);

            ritaStjarnBana(o.x, o.y, 4, o.radie * 1.05, o.radie * 0.4, o.vinkel);
            ctx.fillStyle = '#e879f9';
            ctx.fill();
            ritaStjarnBana(o.x, o.y, 4, o.radie * 0.72, o.radie * 0.28, o.vinkel + Math.PI * 0.25);
            ctx.fillStyle = '#6ee7b7';
            ctx.fill();
          } else if (o.typ === 'hjarta') {
            const skala = 1 + 0.08 * Math.sin(o.puls);
            const glod = ctx.createRadialGradient(o.x, o.y, 2, o.x, o.y, o.radie * 1.8);
            glod.addColorStop(0, 'rgba(251, 113, 133, 0.5)');
            glod.addColorStop(1, 'rgba(251, 113, 133, 0)');
            ctx.fillStyle = glod;
            ctx.beginPath();
            ctx.arc(o.x, o.y, o.radie * 1.8, 0, Math.PI * 2);
            ctx.fill();

            ritaHjartBana(o.x, o.y, o.radie * 0.92 * skala);
            ctx.fillStyle = '#fb7185';
            ctx.fill();
            ctx.strokeStyle = '#ffe4e6';
            ctx.lineWidth = 1.5;
            ctx.stroke();
          } else if (o.typ === 'meteor') {
            const glod = ctx.createRadialGradient(o.x, o.y, o.radie * 0.2, o.x, o.y, o.radie * 1.7);
            glod.addColorStop(0, 'rgba(239, 68, 68, 0.45)');
            glod.addColorStop(1, 'rgba(239, 68, 68, 0)');
            ctx.fillStyle = glod;
            ctx.beginPath();
            ctx.arc(o.x, o.y, o.radie * 1.7, 0, Math.PI * 2);
            ctx.fill();

            ctx.beginPath();
            const n = o.kanter.length;
            for (let h = 0; h < n; h++) {
              const v = o.vinkel + (h / n) * Math.PI * 2;
              const r = o.radie * o.kanter[h];
              const px = o.x + Math.cos(v) * r;
              const py = o.y + Math.sin(v) * r;
              if (h === 0) ctx.moveTo(px, py);
              else ctx.lineTo(px, py);
            }
            ctx.closePath();
            ctx.fillStyle = '#2a121f';
            ctx.fill();
            ctx.strokeStyle = '#fb7185';
            ctx.lineWidth = 2;
            ctx.stroke();

            ctx.fillStyle = '#f97316';
            ctx.beginPath();
            ctx.arc(
              o.x + Math.cos(o.vinkel) * o.radie * 0.26,
              o.y + Math.sin(o.vinkel) * o.radie * 0.26,
              o.radie * 0.22,
              0,
              Math.PI * 2
            );
            ctx.fill();
          } else {
            const arRegn = o.typ === 'regn';
            const glod = ctx.createRadialGradient(o.x, o.y, 1, o.x, o.y, o.radie * 1.85);
            glod.addColorStop(0, arRegn ? 'rgba(254, 240, 138, 0.75)' : 'rgba(250, 204, 21, 0.65)');
            glod.addColorStop(1, 'rgba(250, 204, 21, 0)');
            ctx.fillStyle = glod;
            ctx.beginPath();
            ctx.arc(o.x, o.y, o.radie * 1.85, 0, Math.PI * 2);
            ctx.fill();

            ritaStjarnBana(o.x, o.y, arRegn ? 4 : 5, o.radie, o.radie * (arRegn ? 0.36 : 0.46), o.vinkel);
            const stjarnGrad = ctx.createRadialGradient(o.x, o.y, 1, o.x, o.y, o.radie);
            stjarnGrad.addColorStop(0, '#fffbeb');
            stjarnGrad.addColorStop(0.55, '#fde047');
            stjarnGrad.addColorStop(1, '#f59e0b');
            ctx.fillStyle = stjarnGrad;
            ctx.fill();
          }

          ctx.restore();
        }
      }

      function ritaKorg(nuSek) {
        if (skyddsTid > 0 && Math.floor(skyddsTid * 14) % 2 === 0) {
          ctx.save();
          ctx.globalAlpha = 0.42;
        } else {
          ctx.save();
        }

        ctx.translate(korg.x, korg.y);
        ctx.rotate(korg.lutning);

        const skalaX = 1 + korg.studs * 0.12;
        const skalaY = 1 - korg.studs * 0.1;
        ctx.scale(skalaX, skalaY);

        const w = korg.bredd;
        const h = korg.hojd;
        const mult = hamtaMultiplikator(svitAntal);

        if (lage === 'spelar' && magnetTid > 0) {
          ctx.strokeStyle = 'rgba(192, 132, 252, 0.7)';
          ctx.lineWidth = 2;
          ctx.setLineDash([6, 5]);
          ctx.beginPath();
          ctx.ellipse(0, 0, w * 0.72, h * 0.92, 0, nuSek * 3, nuSek * 3 + Math.PI * 2);
          ctx.stroke();
          ctx.setLineDash([]);
        }

        const skenRadie = w * (0.72 + mult * 0.08);
        const skenGrad = ctx.createRadialGradient(0, -4, 4, 0, -4, skenRadie);
        skenGrad.addColorStop(0, mult >= 4 ? 'rgba(103, 232, 249, 0.46)' : 'rgba(253, 224, 71, 0.42)');
        skenGrad.addColorStop(1, 'rgba(253, 224, 71, 0)');
        ctx.fillStyle = skenGrad;
        ctx.beginPath();
        ctx.arc(0, -4, skenRadie, 0, Math.PI * 2);
        ctx.fill();

        const sparadePrickar = Math.min(5, Math.floor(fangadeAntal / 4));
        for (let i = 0; i < sparadePrickar; i++) {
          const px = (i - (sparadePrickar - 1) * 0.5) * (w * 0.14);
          ritaStjarnBana(px, -h * 0.22, 4, 4.5, 1.8, nuSek + i);
          ctx.fillStyle = '#fef08a';
          ctx.fill();
        }

        ctx.beginPath();
        ctx.moveTo(-w * 0.5, -h * 0.26);
        ctx.quadraticCurveTo(-w * 0.42, h * 0.58, 0, h * 0.58);
        ctx.quadraticCurveTo(w * 0.42, h * 0.58, w * 0.5, -h * 0.26);
        ctx.closePath();

        const korgGrad = ctx.createLinearGradient(0, -h * 0.3, 0, h * 0.6);
        korgGrad.addColorStop(0, '#f59e0b');
        korgGrad.addColorStop(0.5, '#b45309');
        korgGrad.addColorStop(1, '#78350f');
        ctx.fillStyle = korgGrad;
        ctx.fill();
        ctx.strokeStyle = '#fde68a';
        ctx.lineWidth = 2;
        ctx.stroke();

        ctx.strokeStyle = 'rgba(254, 243, 199, 0.32)';
        ctx.lineWidth = 1.3;
        ctx.beginPath();
        ctx.moveTo(-w * 0.36, h * 0.14);
        ctx.quadraticCurveTo(0, h * 0.24, w * 0.36, h * 0.14);
        ctx.stroke();

        ctx.fillStyle = '#fef08a';
        ctx.beginPath();
        ctx.ellipse(0, -h * 0.26, w * 0.51, h * 0.17, 0, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = 'rgba(120, 53, 15, 0.72)';
        ctx.beginPath();
        ctx.ellipse(0, -h * 0.26, w * 0.43, h * 0.11, 0, 0, Math.PI * 2);
        ctx.fill();

        ctx.restore();
      }

      function ritaEffekter() {
        for (let i = 0; i < partiklar.length; i++) {
          const p = partiklar[i];
          const alfa = begransa(p.liv / p.maxLiv, 0, 1);
          ctx.save();
          ctx.globalAlpha = alfa;
          ctx.fillStyle = p.farg;
          if (p.stjarna) {
            ritaStjarnBana(p.x, p.y, 4, p.radie * 1.4, p.radie * 0.5, p.liv * 6);
            ctx.fill();
          } else {
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.radie, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.restore();
        }

        for (let i = 0; i < texter.length; i++) {
          const t = texter[i];
          const alfa = begransa(t.liv / t.maxLiv, 0, 1);
          ctx.save();
          ctx.globalAlpha = alfa;
          ctx.font = '800 ' + t.storlek + 'px system-ui, sans-serif';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.lineWidth = 3.5;
          ctx.strokeStyle = 'rgba(4, 8, 22, 0.85)';
          ctx.strokeText(t.text, t.x, t.y);
          ctx.fillStyle = t.farg;
          ctx.fillText(t.text, t.x, t.y);
          ctx.restore();
        }

        if (himmelBanner && lage === 'spelar') {
          const andel = himmelBanner.tid / himmelBanner.maxTid;
          const inAlfa = begransa(andel / 0.18, 0, 1);
          const utAlfa = begransa((1 - andel) / 0.25, 0, 1);
          const alfa = Math.min(inAlfa, utAlfa);
          const y = Math.max(106, hojd * 0.19) - (1 - inAlfa) * 10;

          ctx.save();
          ctx.globalAlpha = alfa;
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';

          ctx.font = '900 24px system-ui, sans-serif';
          ctx.lineWidth = 4;
          ctx.strokeStyle = 'rgba(4, 8, 22, 0.88)';
          ctx.strokeText(himmelBanner.rubrik, bredd * 0.5, y);
          ctx.fillStyle = himmelBanner.farg;
          ctx.fillText(himmelBanner.rubrik, bredd * 0.5, y);

          ctx.font = '700 14px system-ui, sans-serif';
          ctx.strokeText(himmelBanner.undertitel, bredd * 0.5, y + 24);
          ctx.fillStyle = '#e2e8f0';
          ctx.fillText(himmelBanner.undertitel, bredd * 0.5, y + 24);
          ctx.restore();
        }
      }

      function rita(nuSek) {
        ctx.save();
        if (skakTid > 0) {
          const styrka = (skakTid / 0.28) * 6;
          ctx.translate(slumpa(-styrka, styrka), slumpa(-styrka, styrka));
        }

        ritaHimmel(nuSek);
        ritaMagnetLinjer();
        ritaObjektLista(nuSek);
        ritaKorg(nuSek);
        ritaEffekter();

        ctx.restore();
      }

      startKnapp.addEventListener('click', () => {
        startaSpel();
      });

      borjaOmKnapp.addEventListener('click', () => {
        startaSpel();
      });

      spelyta.addEventListener('pointerdown', (e) => {
        if (e.target.closest('button') || lage !== 'spelar') return;
        aktivPekareId = e.pointerId;
        sattPekareX(e.clientX, true);
      });

      window.addEventListener('pointermove', (e) => {
        if (lage !== 'spelar') return;
        if (e.pointerType === 'touch' && aktivPekareId !== null && e.pointerId !== aktivPekareId) {
          return;
        }
        sattPekareX(e.clientX, e.pointerType === 'touch');
      });

      window.addEventListener('pointerup', (e) => {
        if (e.pointerId === aktivPekareId) {
          aktivPekareId = null;
        }
      });

      window.addEventListener('pointercancel', (e) => {
        if (e.pointerId === aktivPekareId) {
          aktivPekareId = null;
        }
      });

      spelyta.addEventListener('touchstart', (e) => {
        if (e.target.closest('button') || lage !== 'spelar') return;
        if (e.touches.length > 0) {
          e.preventDefault();
          sattPekareX(e.touches[0].clientX, true);
        }
      }, { passive: false });

      spelyta.addEventListener('touchmove', (e) => {
        if (lage !== 'spelar') return;
        if (e.touches.length > 0) {
          e.preventDefault();
          sattPekareX(e.touches[0].clientX, true);
        }
      }, { passive: false });

      window.addEventListener('mousemove', (e) => {
        if (lage !== 'spelar') return;
        sattPekareX(e.clientX, false);
      });

      window.addEventListener('keydown', (e) => {
        const kod = e.code;
        const nyckel = e.key;
        const arVanster = kod === 'ArrowLeft' || kod === 'KeyA' || nyckel === 'ArrowLeft' || nyckel === 'a' || nyckel === 'A';
        const arHoger = kod === 'ArrowRight' || kod === 'KeyD' || nyckel === 'ArrowRight' || nyckel === 'd' || nyckel === 'D';
        const arSpurt = nyckel === 'Shift';

        if (arVanster || arHoger) {
          e.preventDefault();
          if (lage === 'start') {
            startaSpel();
          }
          if (lage === 'spelar') {
            styrLage = 'tangentbord';
            if (arVanster) tangenter.vanster = true;
            if (arHoger) tangenter.hoger = true;
          }
          return;
        }

        if (arSpurt && lage === 'spelar') {
          tangenter.spurt = true;
          return;
        }

        if ((kod === 'Space' || nyckel === ' ' || nyckel === 'Enter') && !e.repeat) {
          if (lage === 'start' && document.activeElement !== startKnapp) {
            e.preventDefault();
            startaSpel();
          } else if (lage === 'slut' && document.activeElement !== borjaOmKnapp) {
            e.preventDefault();
            startaSpel();
          }
        }
      });

      window.addEventListener('keyup', (e) => {
        const kod = e.code;
        const nyckel = e.key;
        if (kod === 'ArrowLeft' || kod === 'KeyA' || nyckel === 'ArrowLeft' || nyckel === 'a' || nyckel === 'A') {
          tangenter.vanster = false;
        }
        if (kod === 'ArrowRight' || kod === 'KeyD' || nyckel === 'ArrowRight' || nyckel === 'd' || nyckel === 'D') {
          tangenter.hoger = false;
        }
        if (nyckel === 'Shift') {
          tangenter.spurt = false;
        }
      });

      window.addEventListener('blur', () => {
        tangenter.vanster = false;
        tangenter.hoger = false;
        tangenter.spurt = false;
        aktivPekareId = null;
      });

      window.addEventListener('resize', () => {
        uppdateraStorlek();
      });

      byggBakgrund();
      uppdateraStorlek();
      korg.x = bredd * 0.5;
      pekareMalX = bredd * 0.5;
      uppdateraHud(false);
      startKnapp.focus();

      let forraTid = performance.now();
      function spelloop(nu) {
        const dt = Math.min((nu - forraTid) / 1000, 0.05);
        forraTid = nu;
        const nuSek = nu / 1000;

        uppdatera(dt, nuSek);
        rita(nuSek);

        requestAnimationFrame(spelloop);
      }

      requestAnimationFrame(spelloop);
    })();
  