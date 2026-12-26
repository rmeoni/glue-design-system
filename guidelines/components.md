# Components

Naming: `.g-{component}`, `--{variant}`, `__{part}`. State is set with native attributes (`disabled`, `aria-pressed`, `aria-invalid`, `aria-current`, `aria-expanded`), never with state classes.

## Button — `.g-button`
- Variants: default = primary (navy), `--secondary` (outline), `--ghost` (text).
- Sizes: default 48px, `--md` 44px (navbar), `--sm` 36px. `--block` = full width.
- Optional leading 20px SVG icon inside.
- `<a>` to navigate, `<button type="button|submit">` to act. One primary per view/card.
```html
<button class="g-button" type="button">Agendar llamada</button>
<a class="g-button g-button--secondary" href="#">Descargar CV</a>
```

## Icon button — `.g-icon-button`
- 44px round. Variants `--primary`, `--plain`; size `--sm` (36px).
- Always `aria-label`; SVG gets `aria-hidden="true"`.

## Chip — `.g-chip` inside `.g-chip-group`
- Interactive filter/selection. `<button aria-pressed="true|false">`. Unselected = identical to `.g-button--secondary` (48px, same hover and focus). Selected = the `.g-badge` look (tint fill, no border) at button size (48px, 15px bold) + check (automatic).
- Group gets `role="group"` and `aria-label`.

## Badge — `.g-badge`
- Static tag `<span>` (tools, disciplines). Not clickable.

## Eyebrow — `.g-eyebrow`
- Short coral uppercase label above a heading. 1–4 words. Required on every section heading.

## Form — `.g-form` > `.g-field`
```html
<form class="g-form">
  <div class="g-field">
    <label class="g-field__label" for="email">Email <span class="g-required" aria-hidden="true">*</span></label>
    <input class="g-input" id="email" type="email" autocomplete="email" required>
    <p class="g-field__hint">We never share it.</p>
  </div>
</form>
```
- Controls: `.g-input`, `.g-textarea`, `.g-select`. Checkbox/radio: `<label class="g-check"><input type="checkbox"> <span>Text</span></label>`.
- Error: `aria-invalid="true"` + `aria-describedby` pointing to `<p class="g-field__error">` that says how to fix it.
- Placeholder is never a label. Submit is a `.g-button--block` at the end.

## Card — `.g-card`
- 32px padding, 32px radius, border + soft shadow. Parts: `__title` (h3), `__meta` (small secondary), `__footer` (pinned to bottom).
- Modifiers: `--flat` (no shadow), `--surface` (filled, no border).

## Project card — `a.g-project-card`
- Whole card is one link: `.g-media` on top, eyebrow + `__title` + `__text` below. No nested links.

## Media — `.g-media`
- Image/video frame, 48px radius, `--16x9 | --4x3 | --1x1`, `--sm` for 32px radius. Wrap in `figure.g-figure` with `figcaption` for captions.

## Alert — `.g-alert`
- Variants: default info, `--success`, `--warning`, `--error`. Contains an icon SVG + `<div><strong class="g-alert__title">…</strong><p>…</p></div>`.
- `role="alert"` for errors, `role="status"` otherwise.

## Snackbar — `.g-snackbar` (after Material 3)
- Transient confirmation of an action the user just took ("Reserva confirmada", "Enlace copiado"). Fixed bottom center, inverse surface, auto-dismisses in 6 s.
- Markup: `div.g-snackbar#id[role="status"][aria-live="polite"][data-open="false"]` > optional icon SVG, `p.g-snackbar__text`, optional `button.g-snackbar__action[data-glue-snackbar-close]`, `button.g-snackbar__close[data-glue-snackbar-close][aria-label]`. Place it at the end of `body`.
- Show with `Glue.snackbar("id")` or `Glue.snackbar("id", "message")`. One at a time; max one short text action.
- Info, success, warning and error share the same inverse surface; the icon marks the type. `.g-snackbar--inline` is a static preview for docs only.
- Use `.g-alert` instead for anything that must stay on the page, and for blocking errors.

## Banner — `.g-banner`
- Full-width announcement bar right after `</header>`: one short message, one link, one close button. Use it for promotions or events that last days or weeks.
- Markup: `div.g-banner[data-glue-banner="id"]` > `a.g-banner__link` + `button.g-banner__close[data-glue-banner-close][aria-label]` with a 2px line close icon. glue.js hides it on close and remembers the close per id; change the id for a new announcement.
- Navy (`--color-action-primary-bg/fg`), never coral. Scrolls with the page; never fixed. One per page.
- Link text says the benefit or verb + object ("Book a free discovery session with me"), never "here". External links: `target="_blank" rel="noopener"` + visually hidden "(opens in a new tab)".
- Not for errors or action feedback: use `.g-alert` or `.g-snackbar`.

## Skeleton — `.g-skeleton`
- Loading placeholder in the shape of the real content. Shapes: `--text`, `--label`, `--heading`, `--avatar`, `--button`, `--media`.
- Wrap the loading region with `aria-busy="true"`, put `aria-hidden="true"` on the shapes and add `<span class="g-visually-hidden">Cargando…</span>`.
- Shimmer every `--duration-loop` (1600ms); static with reduced motion. Same markup in light and dark (colors are `--color-skeleton-*`).
- Not for loads under 300ms. Never together with a spinner.
- Page and image loading: put `<script>document.documentElement.classList.add("g-js","g-is-loading");setTimeout(function(){document.documentElement.classList.remove("g-is-loading")},4000)</script>` first in `<head>` and load `glue.js`. While loading, text becomes per-line skeleton bars and controls solid shapes; each `.g-media` image shows a skeleton until it loads, then fades in. Always put content images inside `.g-media`.

## Spot icon and feature — `.g-spot-icon`, `ul.g-features > li.g-feature`
- Hand-made icons from `assets/icons/`, inlined. See [icons.md](icons.md).

## Logo — `.g-logo`
- Always the real SVG from `assets/logo/`, never typed text. See [logo.md](logo.md).

## Navbar — `header.g-navbar`
- Structure: `.g-container > .g-navbar__inner > (a.g-navbar__brand.g-logo, ul.g-navbar__links, .g-navbar__actions)` plus `nav.g-navbar__panel` for mobile.
- Links `.g-navbar__link` with `aria-current="page"` on the current one. Max 5 links.
- Actions: optional secondary `--md` button (shows ≥1280px), primary `--md` CTA, menu button (`aria-expanded`, `aria-controls`, hidden ≥992px). Theme and language are not in the navbar: they live in the accessibility settings.
- Below 480px the bar hides its buttons: repeat the primary CTA inside `.g-navbar__panel` as `g-button g-button--md g-button--block`.

### Navbar link states
- Hover: 1px line, 2px below the text; enters from the left and leaves to the right over `--duration-moderate` (400ms), as on uxrodrigo.com. Current: fixed underline, set with `aria-current="page"` (this page), `"true"` (parent section, e.g. Work on a case study) or `"location"` (one-page anchors; add `data-glue-spy` to the header and glue.js tracks the section in view). Pressed (`:active`): `--color-text-accent` + full underline. Focus: global coral outline.
- Disabled: `<a class="g-navbar__link" role="link" aria-disabled="true">` with no `href` (grey `--color-action-disabled-fg`, no underline, not focusable).
- In the mobile panel, hover / current / pressed use a 2px text underline instead.
- Footer and breadcrumb links use the same animated 1px line on hover, in the link color; their text color does not change.
- Every nav and footer link needs a real destination. Never `href="#"`; use the disabled state until the page exists.

## Footer — `footer.g-footer`
- Styled like uxrodrigo.com: navy surface (`--color-footer-bg`; near-black in dark) with light text.
- `nav.g-footer__nav[aria-label]` repeats the navbar links (same order, same `aria-current`), 17px medium, in a row.
- `.g-footer__main` grid (`1fr auto auto`): nav links · `.g-footer__contact` (`h2.g-footer__title`, `p.g-footer__text`, `.g-footer__email` with an 18px envelope icon + mailto link) · `nav.g-footer__links` (social links, 13px semibold, `target="_blank" rel="noopener"` with a visually hidden "(se abre en una pestaña nueva)"). Single column under 992px.
- `.g-footer__bottom > .g-container.g-footer__bottom-inner`: copyright and legal links, 11px, separated by `span.g-footer__dot[aria-hidden]`.
- Link states: normal `--color-footer-text`; hover animated 1px line (text color unchanged); pressed `--color-footer-text-muted`; current fixed line; focus outline `--color-footer-focus`; disabled `role="link" aria-disabled="true"` without `href`.

## Timeline — `ol.g-timeline > li.g-timeline__item`
- Parts: `__date`, `__title` (h3/h5), `__text`. Most recent first.

## Stats — `.g-stats > .g-stat`
- Parts: `__value` (big number with unit), `__label`, `__text`. 2–4 per row.

## Quote — `blockquote.g-quote` with `<cite>`.

## Breadcrumbs — `nav.g-breadcrumbs[aria-label] > ol > li`, current item is `<span aria-current="page">`.

## Accessibility settings — `.g-a11y-button` + `dialog.g-a11y-panel`
- On every page. Load `examples/assets/accessibility.js` in `<head>`, before `i18n.js`: it creates the button and the panel, so do not write their markup.
- Button: 44px, bottom right, above `.g-back-to-top`. Panel: 400×560px beside it; under 768px, a bottom sheet over a dimmed page.
- The navbar text scales too and stays one row: when it does not fit, the script adds `.g-navbar--compact`, `--collapsed`, `--minimal` (hide the secondary button, move the links into the menu, hide the primary button). Repeat every link and button in `.g-navbar__panel`.
- Options: text size 1.0x–2.0x, language, dark mode, text spacing, underlined links. Do not repeat theme or language elsewhere.
- Use type tokens (`--font-size-*`, `--typography-*`) for all text: px sizes do not grow. Do not give text containers a fixed height.

## Utilities
`.g-stack`, `.g-cluster`, `.g-gap-*`, `.g-text-secondary`, `.g-text-accent`, `.g-text-center`, `.g-h1…h6`, `.g-lead`, `.g-small`, `.g-divider`, `.g-visually-hidden`, `.g-skip-link`, `.g-theme-switch` (theme switch from uxrodrigo.com: sun · track with knob · moon, `role="switch"` + `aria-checked`, label "Modo oscuro"; copy its markup from `examples/index.html`), `.g-lang-toggle` (globe icon + target language code), `.g-back-to-top`.

## Do not
- Invent new components when composition with existing ones works.
- Use coral buttons, two primary buttons, or more than one `--inverse` section.
- Override button colors inline (`style="color: inherit"`, `border-color: currentColor`). Inside `.g-section--inverse` use `.g-button--secondary` or `.g-button--ghost` as is: they take on-inverse colors and invert on hover. Never put white or on-inverse text on the light navy tint (`navy.50`/`navy.100`); text there is always `navy.700`.
- Use icon fonts or emoji as icons; use inline SVG line icons.
