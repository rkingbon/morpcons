---
title: JavaScript
description: Drive icons from plain JavaScript, and render static SVG on the server.
group: Build with
order: 13
---

## createMorpCon

```js
import { createMorpCon } from 'morpcons/core';
import sync from 'morpcons/icons/refresh';

const icon = createMorpCon(document.querySelector('#sync'), { icon: sync, size: 20 });

icon.setState('syncing');
await doSync();
icon.setState('synced');
```

The icon is placed inside the target element. Call `icon.destroy()` when you remove it.

## Static SVG

`toSVG` returns markup for any state, with no DOM needed. Use it for server rendering, emails or design files:

```js
import { toSVG } from 'morpcons/core';
import 'morpcons/icons/theme';

const html = toSVG('theme', { state: 'dark', size: 32, strokeWidth: 1.75 });
```

## Listen for changes

```js
const off = icon.on('change', ({ from, to }) => console.log(from, '→', to));
```

The host element also receives a bubbling `morp-change` event.

See the [API reference](/docs/api) for every option.
