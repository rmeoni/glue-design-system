# Banner

Barra de anuncio de ancho completo, justo debajo del navbar: un solo mensaje con un enlace y un botón para cerrar. Sirve para avisos que duran unos días o semanas, como una promoción o un evento.

| | Banner (`.g-banner`) | Alerta (`.g-alert`) | Snackbar (`.g-snackbar`) |
|---|---|---|---|
| Dónde | Debajo del navbar, de borde a borde | En el flujo, junto a lo que explica | Fija abajo, centrada |
| Duración | Hasta que la persona la cierra | Se queda | Se cierra sola a los 6 s |
| Uso | Anuncios y promociones de la página o el sitio | Contexto, avisos y errores | Confirmar una acción |

```html
</header>
<div class="g-banner" data-glue-banner="discovery-session">
  <a class="g-banner__link" href="https://www.uxrodrigo.com/book-a-call.html" target="_blank" rel="noopener">
    Agenda una sesión de descubrimiento gratis conmigo<span class="g-visually-hidden"> (se abre en una pestaña nueva)</span>
  </a>
  <button class="g-banner__close" type="button" data-glue-banner-close aria-label="Cerrar aviso">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true" focusable="false"><path d="M18 6 6 18M6 6l12 12"/></svg>
  </button>
</div>
<main id="main">…</main>
```

- **Color:** `action.primary-bg` con texto `action.primary-fg` (navy 700 y blanco en claro; navy 200 y navy 900 en oscuro). Navy porque es una acción; nunca coral.
- **Texto:** 14 px semibold, centrado. El enlace va subrayado (1 px, 2 px en hover) con separación `space.1`.
- **Medidas:** alto mínimo `size.control-md` (44 px), padding `space.1` vertical y `space.12` lateral para dejar sitio al botón de cerrar (`space.4` a la izquierda bajo 480 px).
- **Cerrar:** botón redondo de `size.control-sm` (36 px), icono de línea de 2 px a `size.icon-md`, hover con un 12 % del color del texto, como el snackbar.
- **Foco:** el anillo usa el color del texto, porque el coral no se ve bien sobre navy.
- **Posición:** después de `</header>`, dentro del flujo. Se desplaza con la página; el navbar sticky queda encima.
- `glue.js`: `data-glue-banner-close` oculta el banner (`hidden`). Si el banner tiene `data-glue-banner="id"`, guarda el cierre en `localStorage` (`glue-banner:id`) y no vuelve a mostrarlo. Cambia el id cuando cambies el anuncio.

## Reglas

- ✅ Un solo banner por página y un solo enlace, con verbo + objeto o el beneficio: "Agenda una sesión de descubrimiento gratis conmigo".
- ✅ Una línea en escritorio. Si en móvil pasa a dos, acorta el texto.
- ✅ Siempre botón de cerrar con `aria-label`. Los enlaces externos llevan `target="_blank" rel="noopener"` y el aviso oculto "(se abre en una pestaña nueva)".
- ❌ No digas "aquí" ni "haz clic aquí": el enlace tiene que tener sentido solo.
- ❌ No lo uses para errores ni para confirmar acciones: usa `.g-alert` o `.g-snackbar`.
- ❌ No lo pongas en coral, no añadas botones ni iconos de colores, y no lo fijes al hacer scroll.
