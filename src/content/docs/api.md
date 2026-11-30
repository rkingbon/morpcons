---
title: API reference
description: Every function, option and method in the morpcons package.
group: Reference
order: 40
---

## createMorpCon(target, options)

Places a live icon inside `target` (an element or a selector) and returns a controller.

| Option | Default | Description |
| --- | --- | --- |
| `icon` | — | Icon object or registered name |
| `name` | — | Alias for `icon` as a name |
| `state` | first state | Initial state |
| `trigger` | `'none'` | `'click'`, `'hover'` or `'none'` |
| `size` | `24` | Width and height in px |
| `strokeWidth` | `2` | Stroke width on the 24px grid |
| `color` | `null` | CSS color. `null` uses `currentColor` |
| `duration` | `null` | Transition length in ms. `null` uses the icon's own |
| `title` | `null` | Accessible name |
| `reducedMotion` | `'instant'` | `'ignore'` to always animate |
| `revert` | `null` | `{ state: ms }`: return to the first state after a trigger |
| `onChange` | — | `({ icon, from, to }) => void` |

### Controller

| Member | Description |
| --- | --- |
| `state` | Current state |
| `icon` | The icon definition |
| `element` | The `<svg>` element |
| `setState(state, { animate })` | Go to a state. `animate: false` jumps there |
| `next()` | Go to the next state in the cycle |
| `update(options)` | Change size, stroke, color, duration, trigger or title |
| `on('change', fn)` | Subscribe. Returns an unsubscribe function |
| `destroy()` | Stop animating and remove listeners |

## toSVG(icon, options)

Returns the SVG markup for one state as a string. Accepts `state`, `size`, `strokeWidth`, `color` and `title`. Works without a DOM.

## Registry

| Function | Description |
| --- | --- |
| `getMorpCon(name)` | A registered icon, or `undefined` |
| `listMorpCons()` | Every registered icon |
| `registerMorpCon(icon)` | Register an icon. Icon modules do this when imported |
| `defineElement(tag)` | Define the web component under another tag name (from `morpcons`, not `morpcons/core`) |

## Icon object

Each icon module's default export is a read-only object:

```ts
{
  name: 'download',
  title: 'Download',
  category: 'pointers',
  tier: 'free' | 'paid',
  tags: string[],
  states: ['idle', 'loading', 'done'],
  duration: 460,
}
```

## Events

The host element dispatches a bubbling `morp-change` `CustomEvent` with `detail: { icon, from, to }` on every state change.
