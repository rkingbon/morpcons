---
title: Install
description: Add the morpcons package to your project and import your first icon.
group: Begin
order: 2
---

## Add the package

MorpCons isn't published to npm. Each release ZIP contains a `morpcons` package folder: unzip it into your project and install it as a local dependency.

```bash
npm install ./morpcons
```

pnpm, Yarn and Bun work the same way (`pnpm add ./morpcons`). The free ZIP contains the free icons. The full ZIP from your purchase contains every icon.

> Release ZIPs ship with v1.0. During the preview, the package lives in this site's repository under `packages/morpcons`.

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
