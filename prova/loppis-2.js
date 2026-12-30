
  (function () {
    var knappar = document.querySelectorAll(".sak");
    var lapp = document.getElementById("lapp");
    var texter = lapp.querySelectorAll("article");

    function visa(namn) {
      knappar.forEach(function (knapp) {
        knapp.setAttribute("aria-pressed", String(knapp.dataset.tips === namn));
      });
      texter.forEach(function (text) {
        text.hidden = text.dataset.lapp !== namn;
      });
    }

    knappar.forEach(function (knapp) {
      knapp.addEventListener("click", function () {
        visa(knapp.dataset.tips);
      });
    });
    lapp.classList.add("vald");
    visa("kopp");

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
