---
title: Web component
description: The <morp-con> element for plain HTML, Astro, Svelte and any other framework.
group: Build with
order: 12
---

## Basic use

```html
<script type="module">
  import 'morpcons';
  import 'morpcons/icons/menu';
</script>

<button aria-label="Toggle menu">
  <morp-con name="menu" trigger="click"></morp-con>
</button>
```

Importing `morpcons` defines the `<morp-con>` element. An element whose icon isn't imported yet waits, and mounts as soon as the icon is registered.

## Set the state

Change the `state` attribute or property:

```js
const icon = document.querySelector('morp-con');
icon.state = 'close';
icon.next();
icon.addEventListener('morp-change', (e) => console.log(e.detail.to));
```

## Attributes

| Attribute | Default | Description |
| --- | --- | --- |
| `name` | — | Icon name |
| `state` | first state | Current state |
| `trigger` | `none` | `click` or `hover` |
| `size` | `24` | Width and height in px |
| `stroke-width` | `2` | Stroke width |
| `color` | `currentColor` | Any CSS color |
| `duration` | icon default | Transition length in ms |
| `label` | — | Accessible name |
| `reduced-motion` | `instant` | `ignore` to always animate |

## Custom tag name

```js
import { defineElement } from 'morpcons';
defineElement('my-icon');
```
