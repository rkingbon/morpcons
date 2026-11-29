---
title: Authoring scenes
description: How a scene is built, and how to add a new one to the package and the site.
group: Reference
order: 32
---

Scenes are plain ES modules. You can write your own with the same runtime, for example a variation of a bundled scene for your product.

## Anatomy

```js
import { defineScene } from 'motivegrids';
import { ease, seg, tween } from 'motivegrids/anim';

export default defineScene({
  id: 'ticket-resolved',
  title: 'Ticket Resolved',
  industry: 'support',
  summary: 'A ticket moves to resolved and the CSAT score lands.',
  duration: 4000,          // ms
  staticTime: 3800,        // the frame shown for reduced motion
  viewBox: [480, 320],
  fields: [
    { key: 'ticket', label: 'Ticket', type: 'text', default: '#4821' },
    { key: 'score', label: 'CSAT', type: 'number', min: 1, max: 5, step: 1, default: 5 },
  ],
  labels: { resolved: 'Resolved' },
  describe: (d, l) => `Ticket ${d.ticket} ${l.resolved.toLowerCase()}, CSAT ${d.score}/5.`,

  build({ el, set, data, labels }) {
    // 1. Create SVG nodes once. Colors use tokens: '@accent', '@surface', …
    el('rect', { x: 0, y: 0, width: 480, height: 320, fill: '@bg' });
    const card = el('g');
    el('rect', { x: 140, y: 110, width: 200, height: 100, rx: 14, fill: '@surface', stroke: '@line' }, card);
    el('text', { x: 160, y: 150, 'font-size': 16, fill: '@ink', text: data.ticket }, card);
    const badge = el('text', { x: 160, y: 182, 'font-size': 12, fill: '@positive', text: labels.resolved }, card);

    // 2. Return a pure function of time.
    return {
      render(t) {
        const p = tween(t, 0, 700, ease.outBack);
        set(card, { transform: `translate(0 ${(1 - p) * 30})`, opacity: seg(t, 0, 300) });
        set(badge, { opacity: seg(t, 1400, 1800) });
      },
    };
  },
});
```

### The `build()` API

| Member | Description |
| --- | --- |
| `el(tag, attrs, parent?)` | Create an SVG element. `fill`, `stroke` and `stop-color` accept `@token`. `text` sets text content |
| `set(node, attrs)` | Update attributes (same rules as `el`) |
| `defs` | The `<defs>` element, for gradients and clip paths |
| `uid(name)` | A page-unique id for gradients and clip paths |
| `color(token)` | `var(--mgx-token)` for use inside computed styles |
| `data`, `labels` | Resolved values (defaults merged, numbers clamped) |
| `w`, `h`, `root`, `theme` | ViewBox size, root group, active theme |

### Rules that keep scenes reliable

1. `render(t)` must depend **only** on `t`, `data` and `labels`. That's what makes seeking, pausing and static frames exact.
2. Create nodes in `build()` and only **update** them in `render()`.
3. Draw with tokens only, never hard-coded colors, so themes and brand colors work.
4. Avoid layout reads such as `getBBox()` in `render()`. Estimate text width (about 0.55 × font size per character) and truncate long text.
5. Pick a `staticTime` that tells the whole story in one frame.

## Adding a scene to this repository

1. Create `packages/motivegrids/src/scenes/<id>.js` (copy a similar scene as a starting point) and include the `@mg-source` marker in its header comment.
2. Add it to `packages/motivegrids/src/scenes/index.js`: the import, the named export and the `scenes` array. Its position sets its `MG-xx` code.
3. Set `tier: 'free'` or `'paid'`. The release script puts only free scenes in the free edition.
4. If it's a new industry, add it to `industries` in `src/lib/catalog.ts`.
5. Check it at `/dev/playground?scene=<id>` (light and dark side by side; `&t=<ms>` renders one frame), then on its Library page.
6. Run `npm test` and `npm run build`. The Library, detail page, docs [Scene reference](/docs/scenes), search and counts update automatically from the definition.
