/*
 * Ambientação sazonal mínima: mantém somente a neve e as logos natalinas.
 * Altere esta variável para false para restaurar as logos originais e remover a neve.
 */
window.christmasMode = true;

(() => {
  if (!window.christmasMode) return;

  const body = document.body;
  if (!body || body.classList.contains("christmas-mode")) return;

  const decor = document.createElement("div");
  decor.className = "christmas-decor";
  decor.setAttribute("aria-hidden", "true");

  const snow = document.createElement("div");
  snow.className = "christmas-snow";
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (!reducedMotion) {
    for (let index = 0; index < 28; index += 1) {
      const flake = document.createElement("i");
      const size = 3 + ((index * 7) % 8);
      const left = (index * 37 + 11) % 101;
      const duration = 12 + ((index * 11) % 15);
      const delay = -((index * 13) % 24);
      const opacity = (24 + ((index * 17) % 46)) / 100;
      const drift = -24 + ((index * 19) % 49);
      const isCrystal = index % 4 === 0;

      flake.className = `christmas-snowflake${isCrystal ? " christmas-snowflake--crystal" : ""}`;
      if (isCrystal) flake.textContent = "❄";
      flake.style.setProperty("--snow-size", `${size}px`);
      flake.style.setProperty("--snow-left", `${left}%`);
      flake.style.setProperty("--snow-duration", `${duration}s`);
      flake.style.setProperty("--snow-delay", `${delay}s`);
      flake.style.setProperty("--snow-opacity", opacity.toFixed(2));
      flake.style.setProperty("--snow-drift", `${drift}px`);
      snow.append(flake);
    }
  }

  decor.append(snow);
  body.prepend(decor);
  body.classList.add("christmas-mode");

  const indexLogo = document.querySelector(".momentus-logo img");
  if (indexLogo) {
    indexLogo.src = "assets/images/brand/momentus-logo-christmas-index.png";
    indexLogo.width = 500;
    indexLogo.height = 333;
  }

  document
    .querySelectorAll(".catalog-logo img, .catalog-footer__brand img")
    .forEach((logoImage) => {
      logoImage.src = "assets/images/brand/momentus-logo-christmas.png";
      logoImage.width = 1536;
      logoImage.height = 1024;
    });
})();
