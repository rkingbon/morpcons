---
title: Themes, colors & sizing
description: Light, dark and auto themes, color tokens, CSS variables, fonts, and responsive sizing.
group: Customize
order: 20
---

## Themes

Every scene draws only with **color tokens**, so one switch restyles the whole scene:

```js
createScene(el, { scene, theme: 'dark' });   // 'light' (default) | 'dark' | 'auto'
scene.update({ theme: 'auto' });             // follows prefers-color-scheme
```

## Color tokens

| Token | Role |
| --- | --- |
| `bg` | Scene background |
| `surface` | Cards, panels |
| `surface-2` | Secondary surfaces, tracks, ground |
| `ink` | Primary text and strokes |
| `muted` | Secondary text |
| `line` | Borders and dividers |
| `accent` | Primary highlight (water, progress, routes) |
| `accent-2` | Secondary highlight (shrimp, parcels, pins) |
| `positive` | Success states |
| `warning` | Thresholds, pending states |
| `danger` | Errors, critical alerts |

Soft tints (`accent-soft`, `positive-soft`, …) are derived automatically with `color-mix()`, so you don't need to set them.

### Override with the `colors` option

```js
createScene(el, {
  scene,
  colors: { accent: '#0B7A75', accent2: '#E76F51', positive: '#2A9D8F' },
});
```

Keys can be camelCase (`accent2`, `surface2`) or kebab-case (`'accent-2'`).

### Override with CSS

Tokens are CSS custom properties named `--mg-<token>`. Set them on any ancestor to brand every scene at once:

```css
.dashboard {
  --mg-accent: #0b7a75;
  --mg-accent-2: #e76f51;
  --mg-font: 'Inter', system-ui, sans-serif;
  --mg-font-mono: 'JetBrains Mono', monospace;
  --mg-radius: 8px;
}
```

The `colors` option wins over CSS because it is set inline on the scene.

| Variable | Default | Purpose |
| --- | --- | --- |
| `--mg-<token>` | theme value | Any color token |
| `--mg-font` | system UI stack | Text in scenes |
| `--mg-font-mono` | system monospace | Numbers, codes, timestamps |
| `--mg-radius` | `14px` | Corner radius of the scene |
| `--mg-width` | `100%` | Set by the `size` option |

## Labels and translation

All on-screen copy that isn't data lives in `labels`. Override it to translate:

```js
createScene(el, {
  scene: inquiryPipeline,
  labels: { new: 'Nuevo', contacted: 'Contactado', viewing: 'Visita', closed: 'Cerrado' },
});
```

Each scene's label keys are listed in the [Scene reference](/docs/scenes).

## Sizing and responsive behavior

Scenes are vector graphics with a fixed 3:2 aspect ratio (`viewBox` 480×320). By default a scene fills its container's width:

```css
.card .scene { width: 100%; }       /* default: fluid */
```

```js
createScene(el, { scene, size: 360 });       // fixed 360px wide
createScene(el, { scene, size: '40vw' });    // any CSS length
```

`max-width: 100%` always applies, so a fixed size never overflows on small screens. For legibility, give scenes at least about **280px** of width. The text is drawn at 9–12px in viewBox units.

To fit a fixed-height slot, size by width: `size: height * 1.5`.
