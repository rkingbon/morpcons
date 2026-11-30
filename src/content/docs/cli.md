---
title: CLI
description: Copy icons, loaders and text effects into your project as source files, search the catalog, and install the agent skill.
group: Tools
order: 70
---

The `morpcons` CLI copies items into your project as plain source files you own and can edit. It comes with the package, so there's nothing extra to install:

```bash
npx morpcons add copy menu loader-ring effect-roll
```

```text
✓ copy → src/lib/morpcons/icons/copy.js
✓ menu → src/lib/morpcons/icons/menu.js
✓ loader-ring → src/lib/morpcons/loaders/ring.js
✓ effect-roll → src/lib/morpcons/effects/roll.js
```

Import each file once, then use the item by name like any other MorpCon:

```jsx
import { MorpCon } from 'morpcons/react';
import '@/lib/morpcons/icons/copy';

<MorpCon name="copy" state={copied ? 'done' : 'idle'} />
```

The copied files import the engine from the `morpcons` package, so keep it installed (`npm install morpcons`).

> Using the package directly (`import 'morpcons/icons/copy'`) works just as well. Copy items with the CLI when you want to tweak an icon's paths or timing, or keep the source in your repo.

## Names

Icons and unique icons use their own name. Loaders and text effects have a prefix:

| Kind | Name | Example |
| --- | --- | --- |
| Icon | `<name>` | `copy` |
| Unique icon | `<name>` | `egg-chick` |
| Loader | `loader-<name>` | `loader-ring` |
| Text effect | `effect-<name>` | `effect-roll` |

## Commands

| Command | What it does |
| --- | --- |
| `npx morpcons add <name…>` | Copy items into your project |
| `npx morpcons list [icons\|unique\|loaders\|effects]` | List items. Add `--free` or `--pro` to filter |
| `npx morpcons search <words…>` | Find items by name, title, category or tag |
| `npx morpcons skill` | Install the [agent skill](/docs/skill) |
| `npx morpcons mcp` | Run the [MCP server](/docs/mcp) |

## Options

| Option | Default | Description |
| --- | --- | --- |
| `--dir <path>` | `src/lib/morpcons`, or `lib/morpcons` without a `src` folder | Where `add` writes files |
| `--overwrite` | off | Replace files that already exist. Otherwise they're skipped |
| `--registry <url>` | `https://morpcons.example` | Registry to install from. Also read from `MORPCONS_REGISTRY` |

## Pro items

Pro items need your license key in the `MORPCONS_LICENSE_KEY` environment variable:

```bash
MORPCONS_LICENSE_KEY=your-license-key npx morpcons add ai-chat
```

The CLI sends the key only to this site, in an `Authorization` header over HTTPS, and never prints or saves it. See [License keys](/docs/unlock) for where to find yours and how to store it.

## Exit codes

`0` when everything was added, `1` when an item failed (not found, needs a key, network error), and `2` for a usage error. Use them in scripts and CI.
