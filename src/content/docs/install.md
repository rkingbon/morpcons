---
title: Install the free package
description: Install MotiveGrids from the release tarball, with a bundler or with a plain import map.
group: Start
order: 2
---

MotiveGrids is distributed as a release ZIP rather than through the public npm registry. Each ZIP contains an npm-installable tarball, the readable source, examples and docs.

```text
motivegrids-free-0.1.0/
├── motivegrids-0.1.0.tgz     ← npm install this
├── package/                  ← the same package, unpacked (for import maps / copying)
├── examples/                 ← vanilla, react-vite, vue-vite
├── docs/                     ← these docs as Markdown
├── LICENSE.md
└── README.md
```

## With a bundler (Vite, webpack, Next.js, Nuxt, Astro…)

Copy the tarball somewhere stable in your repository (for example `vendor/`) and install it:

```bash
mkdir -p vendor
cp ~/Downloads/motivegrids-free-0.1.0/motivegrids-0.1.0.tgz vendor/
npm install ./vendor/motivegrids-0.1.0.tgz
```

npm records it in `package.json` as `"motivegrids": "file:vendor/motivegrids-0.1.0.tgz"`. Commit the tarball so CI and teammates can install without downloading anything.

Then import what you need:

```js
import { createScene } from 'motivegrids';
import orderJourney from 'motivegrids/scenes/order-journey';

createScene('#checkout-story', { scene: orderJourney, theme: 'auto' });
```

Import scenes individually (`motivegrids/scenes/<id>`) and your bundler will only include the scenes you use.

## Without a bundler (import map)

Copy the unpacked `package/` folder into your static files, for example as `/vendor/motivegrids/`, and map the bare specifiers:

```html
<script type="importmap">
  {
    "imports": {
      "motivegrids": "/vendor/motivegrids/src/index.js",
      "motivegrids/": "/vendor/motivegrids/src/"
    }
  }
</script>

<script type="module">
  import { registerScene } from 'motivegrids';
  import appointmentBooking from 'motivegrids/scenes/appointment-booking.js';
  registerScene(appointmentBooking);
</script>

<motive-scene scene="appointment-booking"></motive-scene>
```

With an import map, include the `.js` extension on scene paths. Package `exports` only apply inside Node and bundlers. The [vanilla example](#examples) in the ZIP uses exactly this setup.

## Requirements

- Modern evergreen browsers (custom elements, `IntersectionObserver`, CSS `color-mix()`).
- React 18+ for `motivegrids/react`, Vue 3.3+ for `motivegrids/vue`.
- Server-side rendering is safe: importing the package on the server does nothing. Scenes mount on the client.

## Examples

The `examples/` folder has three runnable projects:

| Folder | Run it |
| --- | --- |
| `examples/vanilla` | Serve the release folder (`npx serve .`) and open `/examples/vanilla/` |
| `examples/react-vite` | `cd examples/react-vite && npm install && npm run dev` |
| `examples/vue-vite` | `cd examples/vue-vite && npm install && npm run dev` |

## Upgrading to the full collection

The full ZIP contains a tarball with the same package name. Install it over the free one, and existing imports keep working:

```bash
cp ~/Downloads/motivegrids-full-0.1.0/motivegrids-0.1.0.tgz vendor/
npm install ./vendor/motivegrids-0.1.0.tgz
```

See [Unlock the full collection](/docs/unlock).
