# MotiveGrids

Animated, code-ready workflow scenes for real-world software.

Each scene is a short (3–7 s) story built from layered SVG and driven by typed data. Use the `<motive-scene>` custom element on any page, call `createScene()` directly, or use the React and Vue wrappers. All of them run on the same dependency-free core.

## Install

```bash
npm install ./motivegrids-0.1.0.tgz
```

## Use

```html
<script type="module">
  import { registerScene } from 'motivegrids';
  import pondHealth from 'motivegrids/scenes/pond-health';
  registerScene(pondHealth);
</script>

<motive-scene scene="pond-health" theme="auto" data='{"oxygen": 6.8}'></motive-scene>
```

```js
import { createScene } from 'motivegrids';
import orderJourney from 'motivegrids/scenes/order-journey';

const scene = createScene('#order', { scene: orderJourney, data: { quantity: 3 }, loop: false });
scene.on('complete', () => console.log('done'));
```

```jsx
import { MotiveScene } from 'motivegrids/react';
<MotiveScene scene={orderJourney} theme="auto" onComplete={() => {}} />
```

```vue
<MotiveScene :scene="appointmentBooking" theme="auto" @complete="done" />
```

## Documentation

The full documentation is in `docs/` in the release ZIP and online at `/docs` on the MotiveGrids site:

- Quick start, install (bundler or import map)
- Scene API: options, controller, events
- Scene reference: the data fields and labels of every scene
- Themes, colors, sizing · Playback · Accessibility & reduced motion · Performance
- License & commercial use · Troubleshooting

## License

See `LICENSE.md`. The license key you received with a purchase unlocks downloads and updates. This code contains no license checks.
