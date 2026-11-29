---
title: Troubleshooting
description: Common errors and how to fix them.
group: About
order: 41
---

## The element renders nothing

- **The scene isn't registered.** `<motive-scene scene="…">` looks scenes up by id. Import the module and call `registerScene()` before (or after) the element appears:

```js
import { registerScene } from 'motivegrids';
import feedingCycle from 'motivegrids/scenes/feeding-cycle';
registerScene(feedingCycle);
```

  The element waits, without an error, until a scene with that id is registered, and then mounts. Check that the id is spelled exactly as in the [Scene reference](/docs/scenes).
- **`motivegrids` was never imported**, so the custom element isn't defined. Import it at least once on the page.
- **The container has zero width** (for example an empty flex item). Give it a width.

## `Unknown scene "…"` with createScene()

You passed a string id that isn't registered. Pass the definition object instead (`scene: feedingCycle`) or register it first.

## `createScene(): target element not found`

The selector didn't match anything when the call ran. Run your code after the DOM is ready, or pass the element itself.

## Attributes like `loop` don't turn off

`autoplay` and `loop` default to on. Use `loop="false"`; a bare `loop` attribute keeps it on.

## `data` attribute is ignored

The attribute must be valid JSON with double quotes. The console shows `ignored invalid JSON in "data"`.

```html
<motive-scene scene="pond-health" data='{"oxygen": 6.8}'></motive-scene>
```

## A select field ignores my value

Select values are strings. `interval: 30` falls back to the default, but `interval: '30'` works. See the [Scene reference](/docs/scenes) for allowed values.

## The scene doesn't animate

- Your operating system has **reduced motion** turned on, so scenes show their static frame. That's intentional: see [Accessibility](/docs/accessibility).
- The scene is off-screen. Rendering resumes when it becomes visible.
- `autoplay: false`. Call `play()`.

## Module resolution errors without a bundler

Bare imports like `import 'motivegrids'` need an import map in the browser. Include `.js` on scene paths with import maps (`motivegrids/scenes/pond-health.js`). See [Install](/docs/install#without-a-bundler-import-map).

## React: "Invalid hook call"

Two copies of React are installed. This usually happens when linking the package from a folder that has its own `node_modules`. Install from the `.tgz` instead of linking the folder, or dedupe React.

## License key problems

See the message table in [Unlock the full collection](/docs/unlock#what-each-message-means). If the dialog says unlock isn't available, the site you're on isn't connected to Polar. Download the full ZIP from your Polar customer portal instead.

## Paid download says "Unlock the Library with your license key first"

Your unlock session expired or was locked on this browser, or the key was revoked. Reopen **I have a license key** and enter it again.
