---
title: shadcn/ui
description: Install MorpCons from the registry with the shadcn CLI.
group: Tools
order: 73
---

MorpCons is a shadcn registry. Items install with the shadcn CLI and land next to your other components as source files.

## Free items

Add any free item by its URL:

```bash
npx shadcn@latest add https://morpcons.example/r/copy.json
```

The shadcn CLI installs the `morpcons` package (the engine the files import) and writes the item to `lib/morpcons/icons/copy.js`.

## The full set

Add the MorpCons registry to `components.json`, with your license key in an environment variable:

```json
{
  "registries": {
    "@morpcons": {
      "url": "https://morpcons.example/r/{name}.json",
      "headers": { "Authorization": "Bearer ${MORPCONS_LICENSE_KEY}" }
    }
  }
}
```

Set the key in `.env.local` (keep it out of git):

```bash
MORPCONS_LICENSE_KEY=your-license-key
```

Then install any item by name:

```bash
npx shadcn@latest add @morpcons/ai-chat @morpcons/loader-ring @morpcons/effect-roll
```

Free items work through the same registry with or without a key.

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
| Unique icon | `<name>` | `@morpcons/egg-chick` |
| Loader | `loader-<name>` | `@morpcons/loader-ring` |
| Text effect | `effect-<name>` | `@morpcons/effect-roll` |

The full list, with every item's tier, states and tags, is at [`/r/index.json`](https://morpcons.example/r/index.json).

## Errors

| Status | Meaning |
| --- | --- |
| `401` | A Pro item and no key was sent. Check `MORPCONS_LICENSE_KEY` and the `headers` in `components.json` |
| `403` | The key isn't valid for MorpCons (not found, expired, revoked or for another product) |
| `404` | No item with that name |
| `429` | Too many requests or key attempts. Wait a few minutes |
