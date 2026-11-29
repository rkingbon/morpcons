---
title: Plain JavaScript
description: Use the <motive-scene> custom element or the createScene() API in any page.
group: Use
order: 10
---

There are two ways to use MotiveGrids without a framework. Both use the same runtime.

## The custom element

Importing `motivegrids` defines `<motive-scene>`. Register the scenes you use, then place elements:

```html
<script type="module">
  import { registerScene } from 'motivegrids';
  import packageRoute from 'motivegrids/scenes/package-route';
  registerScene(packageRoute);
</script>

<motive-scene
  scene="package-route"
  theme="dark"
  speed="1.25"
  loop="false"
  data='{"origin":"Manila","hub":"Cebu","destination":"Davao"}'
  label="Your parcel's route"
></motive-scene>
```

| Attribute | Type | Default | Notes |
| --- | --- | --- | --- |
| `scene` | string | — | Id of a registered scene |
| `theme` | `light` \| `dark` \| `auto` | `light` | `auto` follows `prefers-color-scheme` |
| `data` | JSON | field defaults | Scene data, see [Scene reference](/docs/scenes) |
| `labels` | JSON | scene defaults | Override any on-screen text |
| `colors` | JSON | theme | Color tokens, see [Themes & colors](/docs/theming) |
| `size` | number \| CSS length | `100%` | `480` means 480px wide |
| `autoplay` | `"false"` to disable | on | |
| `loop` | `"false"` to disable | on | |
| `speed` | number | `1` | Playback rate |
| `reduced-motion` | `"ignore"` to disable | respected | See [Accessibility](/docs/accessibility) |
| `label` | string | scene title | Accessible name |

`autoplay` and `loop` default to **on**. Write `autoplay="false"` or `loop="false"` to turn them off (a bare attribute doesn't turn them off).

Objects can also be set as properties, which avoids JSON in markup:

```js
const el = document.querySelector('motive-scene');
el.data = { origin: 'Rotterdam', hub: 'Duisburg', destination: 'Prague' };
el.labels = { eta: 'Arrives' };
el.colors = { accent: '#0B7A75' };

el.replay();
el.addEventListener('mg-complete', (e) => console.log(e.detail));
```

The element also exposes `play()`, `pause()`, `replay()`, `seek(ms)`, `showStatic()`, plus `state` and `controller` (the underlying controller).

## createScene()

For full control, mount into any container:

```js
import { createScene } from 'motivegrids';
import inventoryAlert from 'motivegrids/scenes/inventory-alert';

const scene = createScene(document.getElementById('stock'), {
  scene: inventoryAlert,          // definition object (no registration needed) or a registered id
  data: { sku: 'Trail Runner 42', stock: 48, threshold: 12, reorder: 60 },
  theme: 'auto',
  autoplay: true,
  loop: false,
  speed: 1,
  onComplete: () => console.log('restocked'),
});

// later
scene.update({ data: { stock: 30 } }).replay();
scene.destroy();
```

`createScene()` returns a controller. See the full [Scene API](/docs/api).

## Using it in an app

- **Lists and dashboards:** create one scene per card. Off-screen scenes pause automatically.
- **Live data:** call `update({ data })` whenever your data changes. Changing data rebuilds the SVG at the current time; call `replay()` to tell the story again.
- **One-shot stories** (for example after a successful action): use `loop: false` and listen for `complete`.

```js
const done = createScene(slot, { scene: deliveryComplete, loop: false, autoplay: false });
button.addEventListener('click', () => done.replay());
done.on('complete', () => slot.classList.add('is-done'));
```
