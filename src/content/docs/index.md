---
title: Overview & quick start
description: What MotiveGrids is, what's in the package, and a scene on your page in two minutes.
group: Start
order: 1
---

MotiveGrids is a collection of **animated workflow scenes**: small, self-contained SVG stories (3–7 seconds) such as a pond's oxygen recovering, a lead reaching *Closed*, or a parcel arriving at its door. Each scene renders live in the browser from typed data, so the names, numbers and states on screen come from your app.

## What's in the package

| Entry point | What it gives you |
| --- | --- |
| `motivegrids` | `createScene()`, `registerScene()`, and the `<motive-scene>` custom element (auto-registered in browsers) |
| `motivegrids/scenes/<id>` | One scene definition, e.g. `motivegrids/scenes/pond-health` |
| `motivegrids/scenes` | Every scene in your edition, as an array (`scenes`) and named exports |
| `motivegrids/react` | `<MotiveScene>` React component (React 18+) |
| `motivegrids/vue` | `<MotiveScene>` Vue component (Vue 3.3+) |
| `motivegrids/anim` | The easing and timing helpers scenes are written with |

The core has **no runtime dependencies**. React and Vue are optional peer dependencies, needed only if you import their wrappers.

## Editions

- **Free edition**: the full runtime, both framework wrappers, docs and 3 complete scenes: *Pond Health*, *Appointment Booking* and *Order Journey*. They aren't watermarked or limited.
- **Full collection**: all 12 scenes, plus examples and docs, as one ZIP. You get it after purchase via the Library's **I have a license key** dialog or your Polar customer portal.

## Quick start

1. Download the free edition from the [Library](/library) (or `/downloads/motivegrids-free-0.1.0.zip`) and unzip it.
2. Install the tarball inside it:

```bash
npm install ./motivegrids-free-0.1.0/motivegrids-0.1.0.tgz
```

3. Register a scene and place it:

```html
<script type="module">
  import { registerScene } from 'motivegrids';
  import pondHealth from 'motivegrids/scenes/pond-health';

  registerScene(pondHealth);
</script>

<motive-scene scene="pond-health" theme="auto"></motive-scene>
```

The scene fills its container's width and keeps its 3:2 aspect ratio. It plays when it scrolls into view, loops, and pauses while off-screen.

4. Drive it with your data:

```js
const el = document.querySelector('motive-scene');
el.data = { pond: 'North 2', oxygen: 7.1, threshold: 5 };
```

## Next steps

- [Install the free package](/docs/install): with or without a bundler.
- [Scene API](/docs/api): every option, method and event.
- [Scene reference](/docs/scenes): the data fields of each scene.
- [React](/docs/react) and [Vue](/docs/vue) wrappers.
