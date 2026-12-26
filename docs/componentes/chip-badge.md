# Chip y badge

## Chip (interactivo)

Filtra o selecciona una opción de un conjunto pequeño: categorías de proyectos, horarios.

```html
<div class="g-chip-group" role="group" aria-label="Filtrar proyectos">
  <button class="g-chip" type="button" aria-pressed="true">Todos</button>
  <button class="g-chip" type="button" aria-pressed="false">UX research</button>
</div>
```

- **Sin seleccionar**: igual que el [botón secundario](boton.md) en aspecto y comportamiento (48 px, borde de 1.5 px, texto button 15/20, 700, mismo hover y foco). Comparten las mismas reglas CSS.
- **Seleccionado** (`aria-pressed="true"`): toma el estilo del badge (fondo `action.chip-bg`, texto `action.chip-fg`, sin borde) y añade un check de 12 px. Conserva el alto (48 px) y el texto (15/20, 700) del botón para que la fila no salte. Nunca solo color.
- Selección única: en los ejemplos, `data-glue-single` en el grupo deja un solo chip activo.

## Badge (estático)

Etiqueta no interactiva: herramientas, disciplinas, estado.

```html
<span class="g-badge">Figma</span>
```

- Mismo estilo que el chip seleccionado, más bajo: 28 px de alto, texto chip (15/20, 700). Sin borde ni hover.

## Reglas

- ✅ Chip = `<button>`. Badge = `<span>`.
- ✅ Una línea de texto, 1–3 palabras.
- ❌ No uses chips como navegación principal ni como botones de acción.
- ❌ No mezcles chips y badges en la misma fila.
