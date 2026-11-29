---
title: React
description: The MorpCon component for React 18+ and Next.js.
group: Build with
order: 10
---

## Basic use

```jsx
import { useState } from 'react';
import { MorpCon } from 'morpcons/react';
import 'morpcons/icons/copy';

export function CopyButton({ text }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      aria-label={copied ? 'Copied' : 'Copy'}
      onClick={() => {
        navigator.clipboard.writeText(text);
        setCopied(true);
        setTimeout(() => setCopied(false), 1600);
      }}
    >
      <MorpCon name="copy" state={copied ? 'done' : 'idle'} />
    </button>
  );
}
```

Pass `state` from your app and the icon morphs whenever it changes.

## Let the icon toggle itself

For icons whose state doesn't live in your app, use `trigger`:

```jsx
<MorpCon name="heart" trigger="click" onStateChange={(e) => console.log(e.to)} />
```

## Next.js and SSR

The component renders static SVG on the server and on first render, then the live icon takes over in an effect. In the App Router, use it from a Client Component (`'use client'`).

## Ref

```jsx
const icon = useRef(null);
<MorpCon ref={icon} name="refresh" />;
icon.current.setState('syncing');
icon.current.next();
```

## Props

| Prop | Default | Description |
| --- | --- | --- |
| `name` | — | Registered icon name |
| `icon` | — | Icon object, instead of `name` |
| `state` | first state | Current state |
| `trigger` | `'none'` | `'click'` or `'hover'` |
| `size` | `24` | Width and height in px |
| `strokeWidth` | `2` | Stroke width on the 24px grid |
| `color` | `currentColor` | Any CSS color |
| `duration` | icon default | Transition length in ms |
| `title` | — | Accessible name |
| `reducedMotion` | `'instant'` | `'ignore'` to animate even with reduced motion |
| `revert` | icon default | e.g. `{ done: 2000 }`: return to the first state after a trigger |
| `onStateChange` | — | Called with `{ icon, from, to }` |

Other props (`className`, `style`, `data-*`) go to the wrapping `<span>`.
