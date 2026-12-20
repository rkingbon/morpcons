---
title: shadcn/ui
description: Install MorpCons from the registry with the shadcn CLI.
group: Tools
order: 73
---

MorpCons is a shadcn registry. Items install with the shadcn CLI and land next to your other components as source files.

## Add an item

Add any item by its URL:

```bash
npx shadcn@latest add https://morpcons.example/r/copy.json
```

The shadcn CLI installs the `morpcons` package (the engine the files import) and writes the item to `lib/morpcons/icons/copy.js`.

## Add the registry

Add the MorpCons registry to `components.json`:

```json
{
  "registries": {
    "@morpcons": {
      "url": "https://morpcons.example/r/{name}.json"
    }
  }
}
```

Then install any item by name:

```bash
npx shadcn@latest add @morpcons/ai-chat @morpcons/loader-ring @morpcons/effect-roll
```

## Use an item

Import the file once, then use the item by name:

```jsx
import { MorpCon } from 'morpcons/react';
import '@/lib/morpcons/icons/copy';

<MorpCon name="copy" state={copied ? 'done' : 'idle'} />
```

## Names

| Kind | Registry name | Example |
| --- | --- | --- |
| Icon | `<name>` | `@morpcons/copy` |
| Loader | `loader-<name>` | `@morpcons/loader-ring` |
| Text effect | `effect-<name>` | `@morpcons/effect-roll` |

The full list, with every item's states and tags, is at [`/r/index.json`](https://morpcons.example/r/index.json).
