---
title: Overview
description: Icons that morph between their states, and how to get them into your project.
group: Begin
order: 1
---

MorpCons are icons that **animate between states** instead of swapping instantly. Menu turns into close, play into pause, copy into a check, and a sun into a moon. Each icon is one small SVG whose strokes move into their new positions, so state changes feel connected instead of abrupt.

You set the state, the icon does the motion:

```jsx
<MorpCon name="copy" state={copied ? 'done' : 'idle'} />
```

> **Preview release (0.3), on [npm](https://www.npmjs.com/package/morpcons).** All 200 icons, 88 [unique icons](/docs/unique), 60 [loaders](/docs/loaders) and 15 [text effects](/docs/effects) are done. Install with `npm install morpcons`, or use the [CLI](/docs/cli), [shadcn registry](/docs/shadcn), [MCP server](/docs/mcp) and [agent skill](/docs/skill).

## Packages

One package, `morpcons`, with an entry point for each way of using it. They all share the same engine and icons.

| Import | Use it for |
| --- | --- |
| `morpcons/react` | React 18+ and Next.js. [React](/docs/react) |
| `morpcons/vue` | Vue 3.3+ and Nuxt. [Vue](/docs/vue) |
| `morpcons` | The `<morp-con>` web component, for plain HTML, Astro, Svelte or any framework. [Web component](/docs/web-component) |
| `morpcons/core` | `createMorpCon()` and `toSVG()` without the web component. [JavaScript](/docs/javascript) |
| `morpcons/icons/<name>` | One icon. Import only the icons you use. [Icon list](/docs/icons) |
| `morpcons/unique/<name>` | One unique icon. [Unique icons](/docs/unique) |
| `morpcons/loaders/<name>` | One loader. [Loaders](/docs/loaders) |
| `morpcons/effects/<name>` | One text effect. [Text effects](/docs/effects) |

No other runtime dependencies. React and Vue are optional peer dependencies.

## Free and Pro icons

Some icons are free to use in any project, including commercial ones. The rest of the collection is a one-time purchase. Your license key then unlocks the Pro icons' install code and source downloads in the [Library](/library). See [License](/docs/license) for what each tier allows.

## What makes an icon a MorpCon

- **States, not frames.** Every icon has named states (`idle`, `done`, `loading`), and any state can animate to any other.
- **Interruptible.** Change the state mid-animation and the icon turns around smoothly from where it is.
- **Looping states.** Loading and syncing states keep moving until you leave them.
- **Respectful.** With reduced motion turned on, icons change instantly and loops stand still.
- **Renders on the server.** The first paint is a static SVG, so there is no blank space before JavaScript loads.

## Next steps

1. [Install](/docs/install) the package.
2. Pick your framework: [React](/docs/react), [Vue](/docs/vue) or the [web component](/docs/web-component).
3. Browse the [Library](/library) for icon names and their states.
