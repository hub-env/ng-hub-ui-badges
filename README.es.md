> [!IMPORTANT]
> **Este repositorio se ha trasladado.** El código de `ng-hub-ui-badges` está en [`hub-ui`](https://github.com/hub-env/hub-ui/tree/main/projects/badges), con los demás paquetes de Hub UI. Las incidencias y los pull requests se abren allí. El paquete de npm es el mismo.

# ng-hub-ui-badges

**Español** | [English](./README.md)

[![NPM Version](https://img.shields.io/npm/v/ng-hub-ui-badges.svg)](https://www.npmjs.com/package/ng-hub-ui-badges)
[![Angular](https://img.shields.io/badge/Angular-21%2B-red.svg)](https://angular.dev)
[![License](https://img.shields.io/npm/l/ng-hub-ui-badges.svg)](LICENSE)

Badges semánticos para Angular orientados a estados, contadores y tags removibles, con variables CSS y mixins SCSS públicos para familias de color personalizadas.

## Documentación y ejemplos

Este paquete forma parte de [Hub UI](https://hubui.dev/en/), una colección de librerías de componentes Angular para aplicaciones standalone.

- Docs: https://hubui.dev/en/badges/overview/
- Ejemplos: https://hubui.dev/en/badges/examples/
- Hub UI: https://hubui.dev/en/
- Hub UI en GitHub (incidencias, roadmap y cómo contribuir): https://github.com/hub-env/hub-ui

## Familia de librerías `ng-hub-ui`

Esta librería forma parte del ecosistema **Hub UI**:

- [ng-hub-ui-accordion](https://www.npmjs.com/package/ng-hub-ui-accordion) (obsoleta — usa ng-hub-ui-panels)
- [ng-hub-ui-action-sheet](https://www.npmjs.com/package/ng-hub-ui-action-sheet)
- [ng-hub-ui-avatar](https://www.npmjs.com/package/ng-hub-ui-avatar)
- [ng-hub-ui-badges](https://www.npmjs.com/package/ng-hub-ui-badges) ← Estás aquí
- [ng-hub-ui-board](https://www.npmjs.com/package/ng-hub-ui-board)
- [ng-hub-ui-breadcrumbs](https://www.npmjs.com/package/ng-hub-ui-breadcrumbs)
- [ng-hub-ui-buttons](https://www.npmjs.com/package/ng-hub-ui-buttons)
- [ng-hub-ui-calendar](https://www.npmjs.com/package/ng-hub-ui-calendar)
- [ng-hub-ui-dropdown](https://www.npmjs.com/package/ng-hub-ui-dropdown)
- [ng-hub-ui-ds](https://www.npmjs.com/package/ng-hub-ui-ds)
- [ng-hub-ui-forms](https://www.npmjs.com/package/ng-hub-ui-forms)
- [ng-hub-ui-history](https://www.npmjs.com/package/ng-hub-ui-history)
- [ng-hub-ui-icons](https://www.npmjs.com/package/ng-hub-ui-icons)
- [ng-hub-ui-loading](https://www.npmjs.com/package/ng-hub-ui-loading)
- [ng-hub-ui-metrics](https://www.npmjs.com/package/ng-hub-ui-metrics)
- [ng-hub-ui-milestones](https://www.npmjs.com/package/ng-hub-ui-milestones)
- [ng-hub-ui-modal](https://www.npmjs.com/package/ng-hub-ui-modal)
- [ng-hub-ui-nav](https://www.npmjs.com/package/ng-hub-ui-nav)
- [ng-hub-ui-paginable](https://www.npmjs.com/package/ng-hub-ui-paginable)
- [ng-hub-ui-panels](https://www.npmjs.com/package/ng-hub-ui-panels)
- [ng-hub-ui-portal](https://www.npmjs.com/package/ng-hub-ui-portal)
- [ng-hub-ui-signature](https://www.npmjs.com/package/ng-hub-ui-signature)
- [ng-hub-ui-skeleton](https://www.npmjs.com/package/ng-hub-ui-skeleton)
- [ng-hub-ui-sortable](https://www.npmjs.com/package/ng-hub-ui-sortable)
- [ng-hub-ui-spreadsheet](https://www.npmjs.com/package/ng-hub-ui-spreadsheet)
- [ng-hub-ui-stepper](https://www.npmjs.com/package/ng-hub-ui-stepper)
- [ng-hub-ui-toast](https://www.npmjs.com/package/ng-hub-ui-toast)
- [ng-hub-ui-utils](https://www.npmjs.com/package/ng-hub-ui-utils)

## Características

- `HubBadgeComponent` para etiquetas, contadores, pills de estado, tags removibles y toggles interactivos.
- `HubChipComponent` y `HubChipSetComponent` para chips de filtro conmutables con selección única o múltiple.
- Seis tratamientos visuales: `solid`, `soft`, `outline`, `ghost`, `subtle`, `surface`.
- Nueve colores semánticos integrados — `primary`, `secondary`, `success`, `danger`, `warning`, `info`, `neutral`, `light`, `dark` — más nombres personalizados registrados y colores literales.
- Escala de tamaños `xs`–`lg` y formas `pill`, `rounded`, `square`.
- Dot de estado opcional, en línea o fijado a una esquina, y acción de cierre accesible; los iconos se proyectan como contenido.
- Mixins SCSS públicos en `ng-hub-ui-badges/styles`: `hub-badge-theme` para retematizar los tokens del contenedor y `hub-badge-variant-rules` / `hub-badge-color-rules` para registrar colores semánticos personalizados.

## Instalación

```bash
npm install ng-hub-ui-badges
```

Tokens compartidos opcionales:

```bash
npm install ng-hub-ui-ds
```

```css
@import 'ng-hub-ui-ds/styles/tokens/hub-tokens.css';
```

## Inicio rápido

```typescript
import { Component } from '@angular/core';
import { HubBadgeComponent } from 'ng-hub-ui-badges';

@Component({
	standalone: true,
	imports: [HubBadgeComponent],
	template: `
		<div class="d-flex flex-wrap gap-2 align-items-center">
			<hub-badge color="success" [dot]="true">Online</hub-badge>
			<hub-badge variant="soft" color="danger" [removable]="true" removeLabel="Quitar filtro urgente">
				Urgente
			</hub-badge>
		</div>
	`
})
export class ExampleComponent {}
```

## API

### `HubBadgeComponent`

| Input | Tipo | Por defecto |
|---|---|---|
| `variant` | `HubBadgeVariant` | `'solid'` |
| `color` | `HubBadgeColor` | `'primary'` |
| `size` | `HubBadgeSize` | `'md'` |
| `shape` | `HubBadgeShape` | `'pill'` |
| `dot` | `boolean` | `false` |
| `removable` | `boolean` | `false` |
| `removeLabel` | `string` | `'Remove badge'` |
| `disabled` | `boolean` | `false` |
| `tooltip` | `string` | `''` |
| `interactive` | `boolean` | `false` |
| `active` | `boolean` | `false` |
| `dotOverlay` | `boolean` | `false` |
| `dotPlacement` | `HubBadgeOverlayPlacement` | `'top-end'` |

Outputs: `removed`, `selected` (se emite al hacer clic / Enter / Espacio cuando `interactive`).

Activa `interactive` para convertir el badge en un toggle; combínalo con `active` para
reflejar el estado pulsado (`--hub-badge-active-bg`). El rol, la parada de tabulación y
`aria-pressed` van en el elemento de contenido del badge, no en el host, así que un badge
`removable` mantiene su botón de descarte como control hermano en vez de anidarlo dentro
del toggle. `dotOverlay` fija el punto
de estado en una esquina (`dotPlacement`, desplazamiento vía `--hub-badge-overlay-offset`) en
lugar del punto en línea.

El icono no es un input: proyéctalo como contenido junto a la etiqueta. El layout interno
(`--hub-badge-gap`, `--hub-badge-direction`, `--hub-badge-align`) los mantiene alineados:

```html
<hub-badge color="danger"><i class="fa-solid fa-bell"></i> 5 alertas</hub-badge>
```

> Distribuye los badges con las utilidades flex estándar — `<div class="d-flex flex-wrap gap-2">` — en vez de un componente dedicado.

### `HubChipComponent`

Chip de filtro interactivo y conmutable. Reutiliza el contrato de acento del badge para sus colores.

| Input | Tipo | Por defecto |
|---|---|---|
| `selected` | `boolean` (`model` bidireccional) | `false` |
| `value` | `unknown` | — |
| `color` | `HubBadgeColor` | `'primary'` |
| `disabled` | `boolean` | `false` |
| `removable` | `boolean` | `false` |
| `removeLabel` | `string` | `'Remove chip'` |

Outputs: `selectedChange`, `removed`, `chipClick`.

Proyecta un icono o avatar mediante el slot `[hubChipLeading]`; la etiqueta es el contenido
por defecto. El toggle es un `<button class="hub-chip__action">` de verdad —con `aria-pressed`,
Espacio y Enter— y el botón de descarte es su hermano, de modo que ambas acciones se anuncian
y se alcanzan por separado.

```html
<hub-chip [(selected)]="onlyFailed" value="failed" color="danger">
	<i hubChipLeading class="fa-solid fa-triangle-exclamation"></i> Fallidos
</hub-chip>
```

### `HubChipSetComponent`

Agrupa chips en un conjunto de selección única o múltiple.

| Input | Tipo | Por defecto |
|---|---|---|
| `selectionMode` | `'single' \| 'multiple'` | `'single'` |
| `value` | `unknown` (`model` bidireccional) | — |

En modo `single`, `value` contiene el `value` del chip seleccionado; en modo `multiple`,
el array de valores seleccionados. Seleccionar un chip en modo `single` deselecciona a sus hermanos.

```html
<hub-chip-set [(value)]="status" selectionMode="single">
	<hub-chip value="open">Abierto</hub-chip>
	<hub-chip value="done">Hecho</hub-chip>
</hub-chip-set>
```

## Sinergia con el tooltip (opcional, agnóstica)

Por defecto el tooltip de desbordamiento usa el atributo nativo `title` del navegador —
**cero dependencias**. Para que todos los badges usen el tooltip de hub-ui, más rico y
tematizable, registra un adaptador una sola vez (por ejemplo el que publica `ng-hub-ui-utils`):

```ts
import { provideHubBadgeTooltip } from 'ng-hub-ui-badges';
import { hubTooltipAdapter } from 'ng-hub-ui-utils';

export const appConfig: ApplicationConfig = {
  providers: [provideHubBadgeTooltip(hubTooltipAdapter)]
};
```

Quita el provider y los badges vuelven al tooltip nativo. Consulta la sección
[Sinergias y agnosticidad](../../README.es.md#sinergias-y-agnosticidad) del ecosistema
para el patrón completo.

## Colores semánticos personalizados

Cada color integrado —y cualquiera personalizado— se deriva de un único acento semántico.
Hay tres formas de registrar un color personalizado, de la más simple a la más explícita.

Registrar solo hace falta para un **nombre que quieras reutilizar**. Desde 22.6.0 `[color]`
acepta también un color literal escrito en la plantilla — `#7c3aed`, `rgb(124 58 237)`,
`oklch(...)`, un color con nombre de CSS — y la familia de roles se deriva igual:

```html
<hub-badge color="#7c3aed">Puntual</hub-badge>
<hub-badge variant="soft" color="rebeccapurple">Color con nombre</hub-badge>
```

Una palabra suelta se resuelve como `var(--hub-sys-color-<nombre>, <nombre>)`, así que un
nombre no registrado sigue pintando cuando coincide con un color de CSS; un literal se usa
tal cual.

### 1. Solo el token de acento (sin SCSS)

Define `--hub-sys-color-<nombre>` en cualquier ámbito. El badge deriva automáticamente los
colores de los roles `soft`, `outline`, `subtle`, … en todas las variantes:

```scss
:root {
	--hub-sys-color-brand: #7c3aed;
}
```

```html
<hub-badge color="brand">Brand</hub-badge>
<hub-badge variant="soft" color="brand">Brand soft</hub-badge>
```

### 2. `hub-badge-color-rules` — familia completa del design system

Cuando ya publicas la familia completa de tokens `--hub-sys-color-<nombre>-*`, este helper
fija cada rol a ella. Ejecútalo dentro de un selector que apunte a `.hub-badge`:

```scss
@use 'ng-hub-ui-badges/styles' as hub;

:root {
	--hub-sys-color-brand: #7c3aed;
	--hub-sys-color-brand-subtle: #ede9fe;
	--hub-sys-color-brand-emphasis: #5b21b6;
	--hub-sys-color-brand-border-subtle: #c4b5fd;
}

.hub-badge {
	@include hub.hub-badge-color-rules('brand');
}
```

### 3. `hub-badge-variant-rules` — valores explícitos

Para registrar una variante fijando uno o varios slots de rol **finales** a un valor diseñado,
pasa los overrides opcionales. Lo que omitas conserva la derivación automática en runtime, así
que es retrocompatible con la forma de solo acento:

```scss
@use 'ng-hub-ui-badges/styles' as hub;

.hub-badge {
	@include hub.hub-badge-variant-rules(
		'brand',
		$accent: #7c3aed,
		$bg: #ede9fe, // --hub-badge-bg
		$fg: #5b21b6, // --hub-badge-color
		$border: #c4b5fd, // --hub-badge-border-color
		$subtle: #ede9fe // --hub-badge-accent-subtle
	);
}
```

Y úsalo desde Angular con `color="brand"`.

## Estilado

La familia pública de tokens incluye:

- `--hub-badge-font-size`
- `--hub-badge-padding-x`
- `--hub-badge-padding-y`
- `--hub-badge-border-radius`
- `--hub-badge-gap`
- `--hub-badge-direction`
- `--hub-badge-align`
- `--hub-badge-accent`
- `--hub-badge-accent-subtle`
- `--hub-badge-accent-emphasis`
- `--hub-badge-accent-border`
- `--hub-badge-dot-size`
- `--hub-badge-remove-size`

Consulta [`docs/css-variables-reference.md`](./docs/css-variables-reference.md) para la referencia completa.

### `hub-badge-theme` — tematizado en una sola llamada

Sobrescribir los tokens uno a uno vale para dos; a partir de ahí, `hub-badge-theme` declara
todo el contenedor en un único include. Cada parámetro es opcional y vale `null` por defecto,
así que solo se emite lo que pasas y el resto conserva los valores del componente. También
tematiza `<hub-chip>`, que lee el mismo contrato de acento:

```scss
@use 'ng-hub-ui-badges/styles' as hub;

.toolbar-badge {
	@include hub.hub-badge-theme(
		$accent: var(--hub-sys-color-brand),
		$border-radius: 0.25rem,
		$padding-x: 0.75rem,
		$font-weight: 500
	);
}
```

Parámetros aceptados: `$accent`, `$bg`, `$color`, `$border-color`, `$border-radius`,
`$border-width`, `$padding-x`, `$padding-y`, `$gap`, `$font-size`, `$font-weight`.

Úsalo para ajustar un ámbito existente; usa `hub-badge-variant-rules` /
`hub-badge-color-rules` de arriba para registrar un **acento con nombre nuevo** que
`[color]` pueda seleccionar después.

## Changelog

Consulta [CHANGELOG.md](./CHANGELOG.md).

## Contribuir

Las contribuciones y la colaboración son bienvenidas.

- Haz un fork del repositorio.
- Crea una rama de funcionalidad.
- Haz commit y push de tus cambios.
- Abre un pull request.

## Apoyo

Si este proyecto te resulta útil y quieres apoyar su desarrollo, puedes invitarme a un café:

[!["Buy Me A Coffee"](https://www.buymeacoffee.com/assets/img/custom_images/orange_img.png)](https://buymeacoffee.com/carlosmorcillo)

- **Incidencias**: [GitHub Issues](https://github.com/hub-env/hub-ui/issues)
- **Autor**: [Carlos Morcillo Fernández](https://www.carlosmorcillo.com)

## Soporte comercial

Mantengo estas librerías yo mismo: soy [Carlos Morcillo Fernández](https://www.carlosmorcillo.com), arquitecto frontend autónomo, y trabajo con equipos que construyen y mantienen aplicaciones Angular.

Si tu equipo depende de Hub-UI y necesita más de lo que se resuelve en un hilo de incidencias, eso es a lo que me dedico: auditorías de arquitectura, sistemas de diseño, migraciones de Angular y mentoría de equipos. Cuando el proyecto pide además diseño y un equipo completo, lo llevo por [Frog Hub](https://froghub.es), mi estudio de desarrollo.

Aquí están [los servicios](https://www.carlosmorcillo.com/servicios/) y aquí puedes [contarme tu proyecto](https://www.carlosmorcillo.com/contacto/).

## Licencia

Este proyecto está licenciado bajo la licencia MIT.
