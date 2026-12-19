# Ajustes de accesibilidad

Botón redondo fijo abajo a la derecha que abre un panel con las preferencias de lectura de la persona. Es el mismo de uxrodrigo.com y sustituye a los interruptores de tema e idioma del navbar.

```html
<head>
  <link rel="stylesheet" href="dist/glue.css">
  <script src="assets/accessibility.js"></script>  <!-- antes de i18n.js, sin defer -->
  <script src="assets/i18n.js"></script>
</head>
<body>
  …
  <script src="assets/glue.js"></script>
</body>
```

[`accessibility.js`](../../examples/assets/accessibility.js) crea el botón y el panel, así que no hay marcado que copiar. Va en el `<head>` para aplicar lo guardado antes del primer pintado. Para abrir el panel desde otro sitio: `<button data-glue-a11y-open>`.

## Opciones

| Opción | Qué hace | Se guarda en |
|---|---|---|
| Tamaño del texto | De 1.0x a 2.0x, en pasos de 0.1 | `localStorage` `glue-text-scale` |
| Idioma | Español o inglés (`Glue.setLang`, de `i18n.js`). Sin `i18n.js`, la fila no aparece | `glue-lang` |
| Modo oscuro | `data-glue-theme-toggle`, de `glue.js`. Compartido con uxrodrigo.com | cookie `theme` y `glue-theme` |
| Más espacio en el texto | Más separación entre letras, palabras y líneas | `glue-text-spacing` |
| Subrayar enlaces | Subraya los enlaces del contenido y del footer | `glue-underline-links` |

"Restablecer ajustes" devuelve el tamaño, el espacio y el subrayado a su valor inicial. No cambia el tema ni el idioma.

## Medidas

| | Escritorio (≥ 768 px) | Teléfono (< 768 px) |
|---|---|---|
| Botón `.g-a11y-button` | 44 px, a 16 px del borde; 12 px encima de `.g-back-to-top` si existe | A 40 px del borde inferior; "Volver arriba" sube con él |
| Panel `.g-a11y-panel` | 400 × 560 px, `radius.xl`, a la izquierda del botón. Aparece subiendo con un fundido (`duration.base`) | Hoja inferior a todo el ancho, con la página oscurecida (`bg.scrim`) |
| Superficie | `bg.raised`, `border.floating`, `elevation.floating` | igual |

- El botón usa `action.floating-bg` (navy.100) y `action.floating-fg` (navy.700), 9.58:1, iguales en ambos temas.
- El botón y "Volver arriba" suben mientras hay un snackbar abierto.

## Tamaño del texto

Por encima de 1.0x, `<html>` recibe `.g-text-scaled` y los tokens `font.size.*` y `font.line-height.*` se multiplican por `--g-type-scale`. Un texto hecho con `var(--font-size-*)` o `var(--typography-*)` crece solo; uno en px, no.

- El navbar también crece, pero sigue siendo una fila del mismo alto. El logo llega a 1.3x y el icono del menú a 1.5x. Si no cabe, `accessibility.js` añade a `.g-navbar`, en este orden: `--compact` (oculta el botón secundario), `--collapsed` (los enlaces pasan al botón de menú, como bajo 992 px) y `--minimal` (oculta el botón principal).
- Todo lo que hay en la barra debe estar también en `.g-navbar__panel`, porque puede ocultarse.
- Los títulos crecen menos donde no cabrían: hasta 1.5x dentro de la retícula, 1.6x bajo 1200 px y 1.4x bajo 480 px. El texto del panel, hasta 1.3x.
- Los botones, chips y badges pasan de alto fijo a alto mínimo, y su texto puede ocupar varias líneas.

## Teclado y lectores de pantalla

- Es un `<dialog>` con título. En el teléfono es modal y retiene el foco; en escritorio no bloquea la página, para ver el cambio mientras se ajusta.
- Se cierra con Escape, con la X, con el mismo botón o pulsando fuera. Con los tres primeros, el foco vuelve al botón que lo abrió.
- Interruptores con `role="switch"` y `aria-checked`; idioma con `aria-pressed`; el tamaño se anuncia al cambiar (`aria-live`).

## Reglas

- ✅ En todas las páginas y siempre en el mismo lugar.
- ✅ Usa tokens de tipografía y prueba la página a 2.0x, en los dos idiomas.
- ❌ No repitas el tema ni el idioma en el navbar.
- ❌ No pongas otro control fijo en la esquina inferior derecha.
