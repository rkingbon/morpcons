---
title: Scene API
description: createScene options, the controller, registration helpers, and the scene definition shape.
group: Reference
order: 30
---

Every integration (custom element, React, Vue) passes these options through to `createScene()`.

## createScene(target, options)

```js
import { createScene } from 'motivegrids';
const controller = createScene(target, options);
```

`target` is an element or a CSS selector. The scene is appended inside it as `div.mg-scene > svg`.

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `scene` | definition \| string | required | A scene definition, or the id of a registered scene |
| `data` | object | field defaults | Typed scene data. Missing keys use field defaults, numbers are clamped to each field's `min`/`max`, and invalid select values fall back to the default |
| `labels` | object | scene defaults | Override on-screen text (useful for translation) |
| `theme` | `'light' \| 'dark' \| 'auto'` | `'light'` | Color theme |
| `colors` | object | — | Color token overrides, e.g. `{ accent: '#0B7A75', accent2: '#E76F51' }` |
| `size` | number \| string | `null` (100%) | Width; numbers are pixels. Height follows the 3:2 aspect ratio |
| `autoplay` | boolean | `true` | Start playing when mounted (and visible) |
| `loop` | boolean | `true` | Restart after a short hold at the end |
| `speed` | number | `1` | Playback rate (`0.5` = half speed) |
| `reducedMotion` | `'static' \| 'ignore'` | `'static'` | With `'static'`, visitors who prefer reduced motion see the static frame |
| `pauseWhenHidden` | boolean | `true` | Stop rendering frames while off-screen |
| `title` | string | scene title | Accessible name of the SVG |
| `onReady`, `onPlay`, `onPause`, `onComplete`, `onLoop` | function | — | Event callbacks (same payload as below) |

## Controller

| Member | Description |
| --- | --- |
| `play()` | Start or resume. Restarts from the beginning if the scene had finished |
| `pause()` | Pause at the current time |
| `replay()` | Jump to `0` and play |
| `seek(ms)` | Render a specific time (clamped to the duration). Doesn't change play state |
| `showStatic()` | Pause and show the scene's meaningful static frame |
| `update(options)` | Change any option. `scene`, `data`, `labels` and `title` rebuild the SVG at the current time |
| `on(event, fn)` | Subscribe; returns an unsubscribe function |
| `destroy()` | Stop and remove the scene and its listeners |
| `state` | `{ playing, time, duration, iteration, reducedMotion }` |
| `element` | The `div.mg-scene` wrapper |
| `scene` | The active definition |

`play`, `pause`, `replay`, `seek`, `showStatic` and `update` return the controller, so calls chain: `scene.update({ data }).replay()`.

## Events

| Event | When | DOM event |
| --- | --- | --- |
| `ready` | After the first render | `mg-ready` |
| `play` | Playback starts or resumes | `mg-play` |
| `pause` | Playback pauses | `mg-pause` |
| `complete` | The timeline reaches the end (every loop) | `mg-complete` |
| `loop` | A new loop begins | `mg-loop` |

The payload is `{ scene, time, iteration }`. DOM events are `CustomEvent`s dispatched on the target element (or the `<motive-scene>` element) and they bubble. More in [Playback](/docs/playback).

## Registration helpers

```js
import { registerScene, getScene, listScenes } from 'motivegrids';
import { scenes } from 'motivegrids/scenes';

registerScene(...scenes);   // or registerScene(scenes)
getScene('pond-health');    // → definition
listScenes();               // → all registered definitions
```

Registration is only needed when you refer to scenes **by id** (the custom element, or `scene: 'pond-health'`). Passing the definition object works without it.

## Other exports

| Export | Description |
| --- | --- |
| `VERSION` | Package version string |
| `THEMES` | Default `light` and `dark` token values |
| `COLOR_TOKENS` | The list of color token names |
| `resolveData(def, data)` | Merge data over a scene's field defaults (with clamping) |
| `resolveLabels(def, labels)` | Merge labels over a scene's defaults |
| `defineScene(def)` | Validate and freeze a scene definition, see [Authoring scenes](/docs/authoring) |
| `defineElement(tag?)` | Define the custom element under another tag name |
| `anim` | Timing helpers (`seg`, `tween`, `ease`, `lerp`, `along`, `quad`, `fmt`, …) |

## Scene definition shape

Each scene module default-exports a frozen definition:

```js
{
  id: 'pond-health',
  title: 'Pond Health',
  industry: 'aquaculture',
  tier: 'free',               // 'free' | 'paid' (catalog metadata only, no runtime effect)
  summary: '…',
  description: '…',
  tags: ['water quality', …],
  duration: 6200,             // ms
  staticTime: 5800,           // ms, the frame shown for reduced motion
  viewBox: [480, 320],
  fields: [{ key: 'oxygen', label: 'Target oxygen', type: 'number', min: 0, max: 10, step: 0.1, default: 6.4, unit: 'mg/L' }, …],
  labels: { reading: 'Dissolved oxygen', … },
  describe(data, labels) { return '…text alternative…'; },
  build(api) { return { render(t) {} }; },
}
```

Field types are `number`, `text`, `select` (with `options: [{ value, label }]`, where values are strings) and `boolean`. The [Scene reference](/docs/scenes) lists every field of every scene.

## TypeScript

Type declarations ship in `types/` and are wired through the package `exports`. Each scene import is typed as a `SceneDefinition`.
