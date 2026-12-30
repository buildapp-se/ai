
    (function () {
      var root = document.documentElement;
      var themeBtn = document.getElementById("theme-toggle");

      if (themeBtn) {
        themeBtn.addEventListener("click", function () {
          var isEvening = root.getAttribute("data-theme") === "kvall";
          if (isEvening) {
            root.removeAttribute("data-theme");
            themeBtn.setAttribute("aria-pressed", "false");
          } else {
            root.setAttribute("data-theme", "kvall");
            themeBtn.setAttribute("aria-pressed", "true");
          }
        });
      }

      var schedule = {
        1: { open: 450, close: 1080, openText: "07.30", closeText: "18.00" },
        2: { open: 450, close: 1080, openText: "07.30", closeText: "18.00" },
        3: { open: 450, close: 1110, openText: "07.30", closeText: "18.30" },
        4: { open: 450, close: 1110, openText: "07.30", closeText: "18.30" },
        5: { open: 450, close: 1200, openText: "07.30", closeText: "20.00" },
        6: { open: 510, close: 1140, openText: "08.30", closeText: "19.00" },
        0: { open: 540, close: 1020, openText: "09.00", closeText: "17.00" }
      };

      var now = new Date();
      var day = now.getDay();
      var minutes = now.getHours() * 60 + now.getMinutes();
      var todayHours = schedule[day];
      var tomorrowHours = schedule[(day + 1) % 7];

      var todayRow = document.querySelector('.hours-table tr[data-day="' + day + '"]');
      if (todayRow) {
        todayRow.classList.add("is-today");
        var dayCell = todayRow.querySelector("th");
        if (dayCell) {
          var badge = document.createElement("span");
          badge.className = "today-tag";
          badge.textContent = "Idag";
          dayCell.appendChild(badge);
        }
      }

      var heroStatusText = document.getElementById("hero-status-text");
      var heroStatusDot = document.getElementById("hero-status-dot");
      var hoursStatusText = document.getElementById("hours-status-text");

      if (todayHours && heroStatusText && hoursStatusText && heroStatusDot) {
        var message = "";
        var isOpen = minutes >= todayHours.open && minutes < todayHours.close;

        if (isOpen) {
          if (todayHours.close - minutes <= 30) {
            message = "Öppet en liten stund till · Vi stänger " + todayHours.closeText + " idag";
          } else {
            message = "Öppet just nu · Vi har öppet till " + todayHours.closeText + " idag";
          }
          heroStatusDot.classList.remove("is-closed");
        } else if (minutes < todayHours.open) {
          message = "Ugnarna värms · Vi öppnar " + todayHours.openText + " idag";
          heroStatusDot.classList.add("is-closed");
        } else {
          message = "Stängt för kvällen · Nygräddat från " + tomorrowHours.openText + " imorgon";
          heroStatusDot.classList.add("is-closed");
        }

        heroStatusText.textContent = message;
        hoursStatusText.textContent = message + ".";
      }

      var filterButtons = document.querySelectorAll(".filter-btn");
      var menuGroups = document.querySelectorAll(".menu-group");
      var moodButtons = document.querySelectorAll(".mood-btn");
      var menuItems = document.querySelectorAll(".menu-item");
      var pairingText = document.getElementById("pairing-text");

      var pairings = {
        morgon: {
          items: ["norrskensbrygg", "surdegssmorgas"],
          label: "Morgonstund:",
          text: " Norrskensbrygg och nybakad surdegssmörgås med Västerbottensost — tillsammans 130 kr."
        },
        eftermiddag: {
          items: ["kokkaffe", "kardemummabulle"],
          label: "Klassisk fika:",
          text: " Kokkaffe i kåsa och en varm, snurrad kardemummabulle — tillsammans 91 kr."
        },
        kvall: {
          items: ["rotfruktssoppa", "lingonmust"],
          label: "Kvällsvärme:",
          text: " Rostad rotfruktssoppa med surdegsbröd och varm lingon- & kryddmust — tillsammans 163 kr."
        }
      };

      function clearPairings() {
        moodButtons.forEach(function (btn) {
          btn.setAttribute("aria-pressed", "false");
        });
        menuItems.forEach(function (item) {
          item.classList.remove("is-paired");
        });
        if (pairingText) {
          pairingText.hidden = true;
          pairingText.textContent = "";
        }
      }

      function applyFilter(selected) {
        filterButtons.forEach(function (btn) {
          var active = btn.getAttribute("data-filter") === selected;
          btn.setAttribute("aria-pressed", active ? "true" : "false");
        });

        menuGroups.forEach(function (group) {
          var match = selected === "alla" || group.getAttribute("data-category") === selected;
          group.hidden = !match;
        });
      }

      filterButtons.forEach(function (btn) {
        btn.addEventListener("click", function () {
          var selected = btn.getAttribute("data-filter") || "alla";
          if (selected !== "alla") {
            clearPairings();
          }
          applyFilter(selected);
        });
      });

      moodButtons.forEach(function (btn) {
        btn.addEventListener("click", function () {
          var mood = btn.getAttribute("data-mood");
          var alreadyActive = btn.getAttribute("aria-pressed") === "true";

          clearPairings();
          if (alreadyActive || !mood || !pairings[mood]) {
            return;
          }

          applyFilter("alla");
          btn.setAttribute("aria-pressed", "true");

          var chosen = pairings[mood];
          menuItems.forEach(function (item) {
            var id = item.getAttribute("data-item");
            if (chosen.items.indexOf(id) !== -1) {
              item.classList.add("is-paired");
            }
          });

          if (pairingText) {
            var strong = document.createElement("strong");
            strong.textContent = chosen.label;
            pairingText.appendChild(strong);
            pairingText.appendChild(document.createTextNode(chosen.text));
            pairingText.hidden = false;
          }
        });
      });
    })();
  