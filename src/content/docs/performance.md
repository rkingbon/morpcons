---
title: Performance
description: Bundle size, rendering cost, and guidance for pages with many scenes.
group: Customize
order: 23
---

## What it costs

- **No dependencies.** The core runtime is a few kilobytes of plain ES modules.
- **Scenes are code, not media.** A scene module is typically 8–16 KB of unminified source (much smaller minified and gzipped), with no images or video to download.
- **One animation loop per playing scene**, using `requestAnimationFrame`. Each frame updates a few dozen SVG attributes. No layout reads happen in the render loop.

## Built-in savings

- **Off-screen pausing:** scenes stop rendering when they leave the viewport (`pauseWhenHidden: true`) and resume when they come back. Background tabs are paused by the browser.
- **Tree-shaking:** import scenes individually (`motivegrids/scenes/<id>`). The `motivegrids/scenes` index pulls in every scene, so use it only for galleries.
- **Static frames:** reduced-motion visitors get a single render with no animation loop.

## Guidance

- **Many scenes on one page** (dashboards, galleries): fine. Only visible scenes animate. Above about 8 visible at once, consider `loop: false` or smaller sizes on low-end devices.
- **Lazy-load** scene modules that sit below the fold:

```js
const io = new IntersectionObserver(async ([entry]) => {
  if (!entry.isIntersecting) return;
  io.disconnect();
  const [{ createScene }, { default: def }] = await Promise.all([
    import('motivegrids'),
    import('motivegrids/scenes/package-route'),
  ]);
  createScene(entry.target, { scene: def });
});
io.observe(document.getElementById('route'));
```

- **Frequent data updates:** `update({ data })` rebuilds the scene's SVG. That is cheap, but debounce rapid input such as sliders (around 100ms) instead of rebuilding on every event.
- **Clean up** in single-page apps: call `destroy()` when removing a scene manually. The React and Vue wrappers do this for you.
