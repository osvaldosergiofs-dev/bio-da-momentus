/*
 * Controle global do tema sazonal.
 * Altere somente esta variável para false para restaurar integralmente
 * a aparência original do site.
 */
window.christmasMode = true;

(() => {
  if (!window.christmasMode) return;

  const body = document.body;
  if (!body || body.classList.contains("christmas-mode")) return;

  const decor = document.createElement("div");
  decor.className = "christmas-decor";
  decor.setAttribute("aria-hidden", "true");

  const lights = document.createElement("div");
  lights.className = "christmas-lights";
  for (let index = 0; index < 18; index += 1) {
    const light = document.createElement("i");
    light.className = "christmas-light";
    lights.append(light);
  }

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

  const sprigMarkup = `
    <svg viewBox="0 0 150 84" role="presentation">
      <path d="M-8 10C38 18 88 42 146 77" fill="none" stroke="#315f4b" stroke-width="4" stroke-linecap="round"/>
      <g fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round">
        <path d="M19 19 5 42M27 23 18 52M38 28 32 60M49 33 48 65M60 38 64 70M72 43 82 73M84 49 101 76M96 55 119 78"/>
        <path d="M23 20 24 2M33 25 40 6M44 30 56 11M56 35 73 17M68 41 89 24M80 47 105 32M92 53 120 42M105 60 135 53"/>
      </g>
      <circle cx="31" cy="31" r="5" fill="#a6404d"/><circle cx="43" cy="38" r="4" fill="#c6535f"/><circle cx="21" cy="28" r="3.5" fill="#d6ab55"/>
      <path d="M66 36c-12-17-22 2-4 8-2 18 18 12 13-3 17-8 2-24-9-5Z" fill="#d6ab55" opacity=".95"/>
    </svg>`;

  ["left", "right"].forEach((side) => {
    const sprig = document.createElement("div");
    sprig.className = `christmas-sprig christmas-sprig--${side}`;
    sprig.innerHTML = sprigMarkup;
    decor.append(sprig);
  });

  ["one", "two", "three"].forEach((position) => {
    const sparkle = document.createElement("span");
    sparkle.className = `christmas-sparkle christmas-sparkle--${position}`;
    sparkle.textContent = "✦";
    decor.append(sparkle);
  });

  const hangingOrnaments = document.createElement("div");
  hangingOrnaments.className = "christmas-hanging-ornaments";
  ["rose", "gold", "green"].forEach((tone, index) => {
    const ornament = document.createElement("span");
    ornament.className = `christmas-hanging-ornament christmas-hanging-ornament--${tone}`;
    ornament.style.setProperty("--ornament-delay", `${index * -0.7}s`);
    hangingOrnaments.append(ornament);
  });
  decor.append(hangingOrnaments);

  decor.prepend(snow);
  decor.prepend(lights);
  body.prepend(decor);
  body.classList.add("christmas-mode");
  if (document.querySelector(".catalog-header")) {
    body.classList.add("christmas-internal");
  }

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

  document.querySelectorAll(".catalog-hero, .about-hero, .momentus-intro").forEach((feature) => {
    const bauble = document.createElement("span");
    bauble.className = "christmas-bauble";
    bauble.setAttribute("aria-hidden", "true");
    feature.append(bauble);
  });

  document.querySelectorAll(".catalog-hero, .about-hero").forEach((feature) => {
    const featureLights = document.createElement("div");
    featureLights.className = "christmas-feature-lights";
    for (let index = 0; index < 12; index += 1) {
      featureLights.append(document.createElement("i"));
    }
    feature.append(featureLights);

    const bells = document.createElement("span");
    bells.className = "christmas-bells";
    bells.innerHTML = `
      <svg viewBox="0 0 84 60" role="presentation">
        <path d="M42 16c-8-15-22-13-29-2 11-2 19 2 24 10m5-8c8-15 22-13 29-2-11-2-19 2-24 10" fill="#b94b57"/>
        <path d="M42 13c-7 8-8 18-5 28h-23c8-7 7-22 14-27m14-1c7 8 8 18 5 28h23c-8-7-7-22-14-27" fill="#d6ab55" stroke="#9b7130" stroke-width="2" stroke-linejoin="round"/>
        <circle cx="32" cy="43" r="4" fill="#a6404d"/><circle cx="52" cy="43" r="4" fill="#a6404d"/>
        <path d="M42 12v38" stroke="#315f4b" stroke-width="3" stroke-linecap="round"/>
        <path d="M31 51c7-5 15-5 22 0" fill="none" stroke="#527b62" stroke-width="4" stroke-linecap="round"/>
      </svg>`;
    feature.append(bells);
  });

  const decoratedSection = document.querySelector(".catalog-section, .about-story, .momentus-intro");
  if (decoratedSection) {
    const stocking = document.createElement("span");
    stocking.className = "christmas-stocking";
    stocking.setAttribute("aria-hidden", "true");
    decoratedSection.append(stocking);

    const candyCane = document.createElement("span");
    candyCane.className = "christmas-candy-cane";
    candyCane.setAttribute("aria-hidden", "true");
    decoratedSection.append(candyCane);
  }

  const footer = document.querySelector(".momentus-footer, .catalog-footer");
  if (footer) {
    const gift = document.createElement("span");
    gift.className = "christmas-gift";
    gift.setAttribute("aria-hidden", "true");
    footer.append(gift);

    const sleigh = document.createElement("div");
    sleigh.className = "christmas-sleigh";
    sleigh.setAttribute("aria-hidden", "true");
    sleigh.innerHTML = `
      <svg viewBox="0 0 330 105" role="presentation">
        <g fill="none" stroke-linecap="round" stroke-linejoin="round">
          <path d="M91 73c17 19 61 20 81 3M84 88c35 9 76 8 105-5" stroke="#d6ab55" stroke-width="4"/>
          <path d="M106 37v35h69c12-10 15-22 16-36-16 8-38 8-58 1Z" fill="#a6404d" stroke="#8f3541" stroke-width="3"/>
          <path d="M111 36c15 8 58 9 79-2" stroke="#fff8e8" stroke-width="6"/>
          <path d="M130 32v-9m18 12V20m18 14V22" stroke="#d6ab55" stroke-width="3"/>
          <path d="M120 25h19v12h-19zm25-7h20v18h-20z" fill="#d6ab55" stroke="#fff8e8" stroke-width="2"/>
          <path d="M191 54c20-3 30-2 46 5" stroke="#527b62" stroke-width="2"/>
          <path d="M239 59c5-16 23-23 34-10 10 12 3 29-10 34-13 4-30-7-24-24Z" fill="#527b62" stroke="#315f4b" stroke-width="3"/>
          <path d="M267 47c-1-12 4-22 13-25m-8 22c6-10 15-13 24-12M280 22l-8-9m10 8 7-10" stroke="#315f4b" stroke-width="3"/>
          <path d="M244 73c-10 7-23 7-34 1m45 8-5 15m23-19 8 15" stroke="#315f4b" stroke-width="4"/>
          <circle cx="273" cy="49" r="2.5" fill="#5d3a3f" stroke="none"/>
          <circle cx="296" cy="37" r="3" fill="#b94b57" stroke="none"/>
          <path d="M18 84c14-12 27-12 41 0 12 10 26 10 39 0" stroke="#d6ab55" stroke-width="3"/>
          <path d="M48 71c-8-10-3-21 8-20 9 1 13 10 9 18" fill="#b94b57" stroke="#8f3541" stroke-width="2"/>
          <path d="M58 51c-2-9 4-15 12-16" stroke="#315f4b" stroke-width="3"/>
        </g>
      </svg>`;
    footer.append(sleigh);
  }
})();
