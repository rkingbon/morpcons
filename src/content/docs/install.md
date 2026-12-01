---
title: Install
description: Add the morpcons package to your project and import your first icon.
group: Begin
order: 2
---

## Add the package

MorpCons is on [npm](https://www.npmjs.com/package/morpcons):

```bash
npm install morpcons
```

pnpm, Yarn and Bun work the same way (`pnpm add morpcons`). The package holds the engine, the React and Vue components, the web components, and every **free** icon, loader and text effect. It has no dependencies.

**Pro items** aren't in the npm package. With a license, copy them into your project with the [CLI](/docs/cli) (`MORPCONS_LICENSE_KEY=… npx morpcons add ai-chat`) or the [shadcn registry](/docs/shadcn), then import the copied file. They use the same engine and components as everything else.

## Import an icon

Icons register themselves when imported. Import the ones you use, then refer to them by name:

```js
import 'morpcons/icons/copy';
import 'morpcons/icons/menu';
```

Importing `morpcons/icons` loads every icon in your edition. That's convenient for prototypes, but per-icon imports keep your bundle small.

## Requirements

- Any modern browser (the engine uses SVG and `requestAnimationFrame`).
- React 18+ for `morpcons/react`, Vue 3.3+ for `morpcons/vue`.
- TypeScript types are included.
