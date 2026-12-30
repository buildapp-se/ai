
  (function () {
    // Kopplar en rad knappar till en ruta där en text i taget visas
    function koppla(knappar, knappnamn, ruta, textnamn, start, efter) {
      var texter = ruta.querySelectorAll("article");

      function visa(namn) {
        var vald = null;
        knappar.forEach(function (knapp) {
          knapp.setAttribute("aria-pressed", String(knapp.dataset[knappnamn] === namn));
        });
        texter.forEach(function (text) {
          var traff = text.dataset[textnamn] === namn;
          text.hidden = !traff;
          if (traff) { vald = text; }
        });
        return vald;
      }

      knappar.forEach(function (knapp) {
        knapp.addEventListener("click", function () {
          var vald = visa(knapp.dataset[knappnamn]);
          if (efter && vald) { efter(vald); }
        });
      });
      ruta.classList.add("vald");
      visa(start);
    }

    koppla(document.querySelectorAll(".sak"), "tips", document.getElementById("lapp"), "lapp", "kopp");

    // På små skärmar ligger kortet under kartan, så rulla fram det om det inte syns
    var lugn = window.matchMedia("(prefers-reduced-motion: reduce)");
    koppla(document.querySelectorAll(".bord"), "bord", document.getElementById("kort"), "kort", "1", function (vald) {
      vald.querySelector("h3").scrollIntoView({
        block: "nearest",
        behavior: lugn.matches ? "auto" : "smooth"
      });
    });

    var lista = document.getElementById("lista");
    var antal = document.getElementById("antal");
    var rutor = lista.querySelectorAll("input");

    function rakna() {
      var klara = lista.querySelectorAll("input:checked").length;
      antal.textContent = klara === rutor.length
        ? "Allt är packat."
        : klara + " av " + rutor.length + " packade";
    }
    lista.addEventListener("change", rakna);
    rakna();
  })();
