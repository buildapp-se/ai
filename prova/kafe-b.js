
(function () {
  "use strict";

  var status = document.getElementById("status");
  var dagar = Array.prototype.slice.call(document.querySelectorAll("#vecka li[data-dag]"));
  var markor = document.createElement("span");
  markor.className = "nu";

  function tal(rad, namn) {
    return parseFloat(rad.style.getPropertyValue(namn));
  }

  function klockslag(t) {
    var timme = Math.floor(t);
    var minut = Math.round((t - timme) * 60);
    return String(timme).padStart(2, "0") + "." + String(minut).padStart(2, "0");
  }

  // Räknar alltid i svensk tid, oavsett var besökaren befinner sig
  function svenskTid() {
    var delar = {};
    new Intl.DateTimeFormat("en-GB", {
      timeZone: "Europe/Stockholm",
      weekday: "short",
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23"
    }).formatToParts(new Date()).forEach(function (del) {
      delar[del.type] = del.value;
    });
    return { dag: delar.weekday, tid: Number(delar.hour) + Number(delar.minute) / 60 };
  }

  function uppdatera() {
    var nu = svenskTid();
    var index = dagar.findIndex(function (rad) { return rad.dataset.dag === nu.dag; });
    if (index < 0) { return; }

    dagar.forEach(function (rad, i) {
      rad.classList.toggle("idag", i === index);
      if (i === index) {
        rad.setAttribute("aria-current", "date");
      } else {
        rad.removeAttribute("aria-current");
      }
    });

    var idag = dagar[index];
    var imorgon = dagar[(index + 1) % dagar.length];
    var oppnar = tal(idag, "--fran");
    var stanger = tal(idag, "--till");
    var oppet = nu.tid >= oppnar && nu.tid < stanger;

    if (oppet) {
      status.textContent = "Öppet nu, vi stänger " + klockslag(stanger);
    } else if (nu.tid < oppnar) {
      status.textContent = "Stängt just nu, vi öppnar i dag " + klockslag(oppnar);
    } else {
      status.textContent = "Stängt för i dag, vi öppnar i morgon " + klockslag(tal(imorgon, "--fran"));
    }
    status.classList.toggle("oppet", oppet);
    status.hidden = false;

    if (nu.tid >= 7 && nu.tid <= 20) {
      markor.style.left = ((nu.tid - 7) / 13 * 100) + "%";
      idag.querySelector(".skala").appendChild(markor);
    } else {
      markor.remove();
    }
  }

  uppdatera();
  setInterval(uppdatera, 30000);
})();
