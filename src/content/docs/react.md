---
title: React
description: The <MotiveScene> component for React 18 and 19.
group: Use
order: 11
---

`motivegrids/react` exports a `MotiveScene` component built on `createScene()`. It renders a `<div>` and mounts the scene on the client, so it works with server rendering (Next.js, Remix, Astro islands).

```jsx
import { useRef, useState } from 'react';
import { MotiveScene } from 'motivegrids/react';
import orderJourney from 'motivegrids/scenes/order-journey';

export function CheckoutStory() {
  const ref = useRef(null);
  const [qty, setQty] = useState(2);

  return (
    <>
      <MotiveScene
        ref={ref}
        scene={orderJourney}
        theme="auto"
        data={{ product: 'Trail Runner', quantity: qty, price: 64 }}
        loop={false}
        onComplete={(e) => console.log('done', e.iteration)}
      />
      <button onClick={() => setQty((q) => q + 1)}>Add one</button>
      <button onClick={() => ref.current.replay()}>Replay</button>
    </>
  );
}
```

## Props

| Prop | Type | Default |
| --- | --- | --- |
| `scene` | scene definition \| registered id | required |
| `data` | object | field defaults |
| `labels` | object | scene defaults |
| `theme` | `'light' \| 'dark' \| 'auto'` | `'light'` |
| `colors` | object | — |
| `size` | number \| string | `'100%'` |
| `autoplay` | boolean | `true` |
| `loop` | boolean | `true` |
| `speed` | number | `1` |
| `reducedMotion` | `'static' \| 'ignore'` | `'static'` |
| `title` | string | scene title (accessible name) |
| `onReady`, `onPlay`, `onPause`, `onComplete`, `onLoop` | `(event) => void` | — |
| `className`, `style`, `id` | | applied to the wrapper `div` |

Changing `scene` remounts the scene. Changing `data`, `labels` or `title` rebuilds the SVG in place. Props are compared by value, so inline objects are fine. Changing `theme`, `colors`, `size`, `loop`, `speed` or `reducedMotion` updates it without a rebuild.

## Ref methods

The `ref` exposes `play()`, `pause()`, `replay()`, `seek(ms)`, `showStatic()` and `state`.

## Next.js

The component only touches the DOM inside effects, so it can render in Server Components trees. Because it uses hooks, put it in a client component (`'use client'`).

## Live check

The preview below is rendered on this page by the `motivegrids/react` wrapper, as a React island.
