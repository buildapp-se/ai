
(function () {
  const rows = Array.from(document.querySelectorAll(".hour-row"));
  if (rows.length < 7) return;
  const status = document.getElementById("oppna-status");
  const now = new Date();
  const idag = (now.getDay() + 6) % 7; // 0 = måndag
  const minuter = now.getHours() * 60 + now.getMinutes();
  const fmt = (m) => String(Math.floor(m / 60)).padStart(2, "0") + ":" + String(m % 60).padStart(2, "0");
  const rad = rows[idag];
  rad.classList.add("dag-idag");
  const oppnar = Number(rad.dataset.open);
  const stanger = Number(rad.dataset.close);
  if (!status) return;
  if (minuter >= oppnar && minuter < stanger) {
    status.textContent = "Öppet just nu – stänger kl " + fmt(stanger) + ".";
  } else {
    status.classList.add("stangd");
    if (minuter < oppnar) {
      status.textContent = "Stängt just nu – öppnar kl " + fmt(oppnar) + " idag.";
    } else {
      const nasta = rows[(idag + 1) % 7];
      status.textContent = "Stängt just nu – öppnar kl " + fmt(Number(nasta.dataset.open)) + " imorgon.";
    }
  }
})();
