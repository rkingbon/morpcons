---
title: Loaders
description: 60 looping loaders in the MorpCons style, for React, Vue, HTML and plain JavaScript.
group: Packs
order: 60
---

The loaders pack adds looping loading animations drawn on the same 24px grid and stroke as the icons: spinners, dots, bars, pulses, shapes and orbits. Browse them all in the [loader library](/library/loaders).

## Use a loader

### React

```jsx
import { MorpLoader } from 'morpcons/react';
import 'morpcons/loaders/ring';

<MorpLoader name="ring" title="Loading" />
```

### Vue

```vue
<script setup>
import { MorpLoader } from 'morpcons/vue';
import 'morpcons/loaders/dots-bounce';
</script>

<template>
  <MorpLoader name="dots-bounce" :size="20" />
</template>
```

### Web component

```html
<script type="module">
  import 'morpcons';
  import 'morpcons/loaders/bars-wave';
</script>

<morp-loader name="bars-wave" label="Loading"></morp-loader>
```

### Plain JavaScript

```js
import { createLoader } from 'morpcons';
import 'morpcons/loaders/ring';

const loader = createLoader('#spinner', { name: 'ring', size: 20 });
loader.pause();
loader.play();
loader.destroy();
```

## Options

| Prop | Default | Description |
| --- | --- | --- |
| `name` | — | Loader name. Import it first: `import 'morpcons/loaders/ring'` |
| `size` | `24` | Width and height in px |
| `strokeWidth` | `2` | Stroke width on the 24px grid |
| `color` | `currentColor` | Any CSS color |
| `speed` | `1` | Playback speed. `2` is twice as fast |
| `paused` | `false` | Stop on the current frame |
| `title` | — | Accessible name (`label` on the web component) |
| `reducedMotion` | `'slow'` | With reduced motion: `'slow'` (30% speed), `'static'` (still frame) or `'ignore'` |

On the web component, use `stroke-width`, `reduced-motion` and the boolean `paused` attribute.

## Performance

- A loader only animates while it's on screen. Offscreen loaders pause automatically and resume when scrolled into view.
- The first paint is a static frame from the server (`loaderSVG()`), so there is no empty box before JavaScript loads.
- Each loader is a few hundred bytes. Import only the ones you use; `import 'morpcons/loaders'` loads them all.

## Accessibility

A loader alone doesn't tell screen readers anything. Either give it a `title`, or put the loading message next to it in an element with `role="status"`:

```html
<div role="status">
  <morp-loader name="ring" size="16"></morp-loader>
  <span>Saving…</span>
</div>
```

With reduced motion turned on, loaders slow down to 30% speed instead of stopping, so they still show that something is happening. Use `reducedMotion="static"` to stop them completely.
