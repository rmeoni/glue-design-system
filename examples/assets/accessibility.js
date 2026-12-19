/* Glue Design System — accessibility.js
   Accessibility settings, as on uxrodrigo.com: a round button in the bottom-right
   corner that opens a panel (a bottom sheet on phones) with text size, language,
   dark mode, text spacing and underlined links.

   Load it in <head>, before i18n.js and not deferred, so saved settings apply
   before the first paint:
     <script src="assets/accessibility.js"></script>
   The button and the panel are created here, so every page shares one copy.
   The text is Spanish and i18n.js translates it, like the rest of the page.
   Open it from anywhere else with:  <button data-glue-a11y-open>…</button>

   What it sets on <html> (styles in css/components.css):
     --g-text-scale + .g-text-scaled    text size, 1.0x to 2.0x (.g-text-scaled-lg from 1.5x)
     .g-text-spacing                    more space between letters, words and lines
     .g-underline-links                 underlined links
   On .g-navbar, when the larger text does not fit in one row:
     .g-navbar--compact, --collapsed, --minimal
   Dark mode is a [data-glue-theme-toggle] row, handled by glue.js. Language uses
   Glue.setLang from i18n.js; without that file the row is hidden. */
(function () {
  var MIN = 10, MAX = 20;   // tenths, to avoid 1.2000000000000002
  var SIZE_KEY = "glue-text-scale";
  var CLOSE_MS = 300;       // duration.base, the transition of .g-a11y-panel
  var root = document.documentElement;
  var phone = window.matchMedia("(max-width: 767px)");

  function load(key) { try { return localStorage.getItem(key); } catch (e) { return null; } }
  function save(key, value) { try { localStorage.setItem(key, value); } catch (e) {} }

  /* ---- Settings ---- */

  // On/off settings: saved under `key`, shown as a class on <html>
  var toggles = {
    spacing: { key: "glue-text-spacing", cls: "g-text-spacing", on: false },
    links: { key: "glue-underline-links", cls: "g-underline-links", on: false }
  };
  var size = MIN;
  var ui = null;

  function clamp(n) { return Math.min(MAX, Math.max(MIN, n)); }
  function sizeLabel() { return (size / 10).toFixed(1); }

  function readAll() {
    var saved = Math.round(parseFloat(load(SIZE_KEY)) * 10);
    size = isNaN(saved) ? MIN : clamp(saved);
    Object.keys(toggles).forEach(function (name) { toggles[name].on = load(toggles[name].key) === "1"; });
  }

  function apply() {
    root.style.setProperty("--g-text-scale", sizeLabel());
    root.classList.toggle("g-text-scaled", size > MIN);
    root.classList.toggle("g-text-scaled-lg", size >= 15);
    Object.keys(toggles).forEach(function (name) { root.classList.toggle(toggles[name].cls, toggles[name].on); });
    syncUi();
  }

  function saveAll() {
    save(SIZE_KEY, sizeLabel());
    Object.keys(toggles).forEach(function (name) { save(toggles[name].key, toggles[name].on ? "1" : "0"); });
    apply();
    // The scroll-spy in glue.js measures the layout on resize
    window.dispatchEvent(new Event("resize"));
  }

  function syncUi() {
    if (!ui) return;
    ui.value.textContent = sizeLabel() + "x";
    // aria-disabled, not disabled: the button keeps focus at the limit
    ui.less.setAttribute("aria-disabled", String(size <= MIN));
    ui.more.setAttribute("aria-disabled", String(size >= MAX));
    ui.spacing.setAttribute("aria-checked", String(toggles.spacing.on));
    ui.links.setAttribute("aria-checked", String(toggles.links.on));
    ui.en.setAttribute("aria-pressed", String(root.lang === "en"));
    ui.es.setAttribute("aria-pressed", String(root.lang !== "en"));
  }

  readAll();
  apply();

  /* ---- Button and panel ---- */

  function row(name, label, attrs) {
    return '<button type="button" class="g-a11y-panel__row" role="switch" aria-checked="false" data-a11y="' + name + '"' + (attrs || "") + '>' +
      "<span>" + label + '</span><span class="g-a11y-panel__switch" aria-hidden="true"></span></button>';
  }

  function build() {
    var button = document.createElement("button");
    button.type = "button";
    button.className = "g-a11y-button";
    button.title = "Ajustes de accesibilidad";
    button.setAttribute("aria-label", "Ajustes de accesibilidad");
    button.setAttribute("aria-haspopup", "dialog");
    button.setAttribute("aria-expanded", "false");
    button.setAttribute("aria-controls", "g-a11y-panel");
    button.setAttribute("data-glue-a11y-open", "");
    button.innerHTML = '<svg viewBox="0 -960 960 960" fill="currentColor" aria-hidden="true" focusable="false"><path d="M423.5-743.5Q400-767 400-800t23.5-56.5Q447-880 480-880t56.5 23.5Q560-833 560-800t-23.5 56.5Q513-720 480-720t-56.5-23.5ZM360-80v-520q-60-5-122-15t-118-25l20-80q78 21 166 30.5t174 9.5q86 0 174-9.5T820-720l20 80q-56 15-118 25t-122 15v520h-80v-240h-80v240h-80Z"/></svg>';

    var panel = document.createElement("dialog");
    panel.id = "g-a11y-panel";
    panel.className = "g-a11y-panel";
    panel.setAttribute("aria-labelledby", "g-a11y-title");
    panel.innerHTML =
      '<div class="g-a11y-panel__head"><h2 class="g-a11y-panel__title" id="g-a11y-title">Ajustes de accesibilidad</h2>' +
        '<button type="button" class="g-icon-button g-icon-button--plain" data-a11y="close" aria-label="Cerrar" title="Cerrar"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true" focusable="false"><path d="M18 6 6 18M6 6l12 12"/></svg></button></div>' +
      '<div class="g-a11y-panel__size" role="group" aria-labelledby="g-a11y-size"><span id="g-a11y-size">Tamaño del texto</span>' +
        '<div class="g-a11y-panel__stepper">' +
          '<button type="button" data-a11y="less" aria-label="Reducir el tamaño del texto" title="Reducir el tamaño del texto">\u2212</button>' +
          '<span class="g-a11y-panel__value" aria-live="polite"></span>' +
          '<button type="button" data-a11y="more" aria-label="Aumentar el tamaño del texto" title="Aumentar el tamaño del texto">+</button>' +
        "</div></div>" +
      '<div class="g-a11y-panel__row g-a11y-panel__language" role="group" aria-labelledby="g-a11y-language"><span id="g-a11y-language">Idioma</span>' +
        '<div class="g-a11y-panel__segments">' +
          '<button type="button" lang="en" data-a11y="en">English</button>' +
          '<button type="button" lang="es" data-a11y="es">Español</button>' +
        "</div></div>" +
      row("theme", "Modo oscuro", " data-glue-theme-toggle") +
      row("spacing", "Más espacio en el texto") +
      row("links", "Subrayar enlaces") +
      '<button type="button" class="g-button g-button--secondary g-button--block g-a11y-panel__reset" data-a11y="reset">Restablecer ajustes</button>';

    document.body.appendChild(button);
    document.body.appendChild(panel);

    ui = { button: button, panel: panel, value: panel.querySelector(".g-a11y-panel__value") };
    panel.querySelectorAll("[data-a11y]").forEach(function (el) { ui[el.getAttribute("data-a11y")] = el; });
    if (!(window.Glue && window.Glue.setLang)) panel.querySelector(".g-a11y-panel__language").hidden = true;
  }

  var closing = 0, opener = null;

  function isOpen() { return ui.panel.open && ui.panel.getAttribute("data-open") === "true"; }

  function open(from) {
    clearTimeout(closing);
    opener = from;
    if (ui.panel.open) ui.panel.close();
    // Phones: modal, which dims the page and keeps focus inside the sheet
    if (phone.matches) {
      ui.panel.showModal();
      root.classList.add("g-a11y-lock");
    } else {
      ui.panel.show();
    }
    void ui.panel.offsetWidth; // start the transition from the closed state
    ui.panel.setAttribute("data-open", "true");
    ui.button.setAttribute("aria-expanded", "true");
  }

  function close(returnFocus) {
    if (!isOpen()) return;
    ui.panel.setAttribute("data-open", "false");
    ui.button.setAttribute("aria-expanded", "false");
    root.classList.remove("g-a11y-lock");
    closing = setTimeout(function () {
      var inside = ui.panel.contains(document.activeElement);
      ui.panel.close();
      if (returnFocus && inside && opener) opener.focus({ preventScroll: true });
    }, CLOSE_MS);
  }

  function step(by) {
    var next = clamp(size + by);
    if (next === size) return;
    size = next;
    saveAll();
  }

  function bind() {
    document.addEventListener("click", function (e) {
      var from = e.target.closest("[data-glue-a11y-open]");
      if (!from) return;
      if (isOpen()) close(true); else open(from);
    });
    ui.close.addEventListener("click", function () { close(true); });
    ui.less.addEventListener("click", function () { step(-1); });
    ui.more.addEventListener("click", function () { step(1); });
    ["spacing", "links"].forEach(function (name) {
      ui[name].addEventListener("click", function () { toggles[name].on = !toggles[name].on; saveAll(); });
    });
    ["en", "es"].forEach(function (lang) {
      ui[lang].addEventListener("click", function () { window.Glue.setLang(lang); });
    });
    // Theme and language are preferences, not adjustments: reset leaves them
    ui.reset.addEventListener("click", function () {
      size = MIN;
      toggles.spacing.on = toggles.links.on = false;
      saveAll();
    });

    // Escape and clicks outside close it
    ui.panel.addEventListener("cancel", function (e) { e.preventDefault(); close(true); });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && isOpen()) { e.preventDefault(); close(true); }
    });
    document.addEventListener("pointerdown", function (e) {
      if (!isOpen() || e.target.closest("[data-glue-a11y-open]")) return;
      var r = ui.panel.getBoundingClientRect();
      if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) close(false);
    });
    // Panel and sheet open differently: close it when crossing the breakpoint
    phone.addEventListener("change", function () { close(false); });
  }

  /* ---- Navbar ----
     One row: when larger text does not fit, hide things step by step. All of
     them are in the menu panel too. */
  var FIT = ["g-navbar--compact", "g-navbar--collapsed", "g-navbar--minimal"];
  var bar = null;

  function fitNavbar() {
    var inner = bar && bar.querySelector(".g-navbar__inner");
    if (!inner) return;
    FIT.forEach(function (cls) { bar.classList.remove(cls); });
    for (var i = 0; size > MIN && i < FIT.length && inner.scrollWidth > inner.clientWidth + 1; i++) bar.classList.add(FIT[i]);
  }

  // Before the first paint: as soon as the navbar has been parsed
  var parsing = new MutationObserver(function () {
    bar = document.querySelector(".g-navbar");
    if (!bar || !bar.nextElementSibling) return;
    parsing.disconnect();
    fitNavbar();
  });
  parsing.observe(root, { childList: true, subtree: true });

  function watchNavbar() {
    parsing.disconnect();
    bar = document.querySelector(".g-navbar");
    fitNavbar();
    window.addEventListener("resize", fitNavbar);
    window.addEventListener("load", fitNavbar);
    if (document.fonts) document.fonts.ready.then(fitNavbar);
  }

  // Before i18n.js translates the page and glue.js syncs the theme switches
  document.addEventListener("DOMContentLoaded", function () {
    build();
    bind();
    syncUi();
    watchNavbar();
    new MutationObserver(function () { syncUi(); requestAnimationFrame(fitNavbar); }).observe(root, { attributes: true, attributeFilter: ["lang"] });
  });

  // Keep other open tabs in step
  window.addEventListener("storage", function (e) {
    if (e.key === SIZE_KEY || e.key === toggles.spacing.key || e.key === toggles.links.key) { readAll(); apply(); fitNavbar(); }
  });
})();
