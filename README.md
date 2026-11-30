# MorpCons

**Icons that morph between states.** 200 animated icons, plus bonus packs of 88 unique icons (objects that transform into other objects), 60 loaders and 15 text effects, for React, Vue and plain HTML on one dependency-free core. This repo holds the `morpcons` package and the Astro site that sells it: homepage, live library, docs and Polar license-key unlock.

```jsx
import { MorpCon } from 'morpcons/react';
import 'morpcons/icons/copy';

<MorpCon name="copy" state={copied ? 'done' : 'idle'} />
```

| Pack | Total | Free | Use it as |
| --- | --- | --- | --- |
| Icons | 200 | 40 | `<MorpCon>`, `<morp-con>`, `createMorpCon()` |
| Unique icons | 88 | 10 | Same as icons, imported from `morpcons/unique/<name>` |
| Loaders | 60 | 10 | `<MorpLoader>`, `<morp-loader>`, `createLoader()` |
| Text effects | 15 | 3 | `<MorpText>`, `<morp-text>`, `createTextEffect()` |

Current version: **0.3.0** (preview), published on npm as [`morpcons`](https://www.npmjs.com/package/morpcons).

## Repository layout

```text
packages/morpcons/             The distributable package (npm workspace)
  src/core.js                  Icon morph engine: parts, states, timing, transitions
  src/loader.js                Loader engine: frame(p) per cycle, offscreen pause, reduced motion
  src/text.js                  Text effect engine: screen-reader copy + animated layer
  src/element.js               <morp-con> web component
  src/loader-element.js        <morp-loader> web component
  src/text-element.js          <morp-text> web component
  src/react.js, src/vue.js     React / Vue wrappers (MorpCon, MorpLoader, MorpText)
  src/icons/*.js               200 icons   (+ generated index.js)
  src/unique/*.js              88 unique icons (+ generated index.js); built with blob() from shapes.js
  src/loaders/*.js             60 loaders  (+ generated index.js)
  src/effects/*.js             15 effects  (+ generated index.js)
  bin/                         `npx morpcons` CLI (add, list, search, skill) and MCP server (mcp)
  types/                       TypeScript declarations
src/                           The Astro site
  pages/index.astro            Homepage
  pages/library.astro          Icon library (customizer, detail drawer, copy code/SVG)
  pages/library/unique.astro   Unique icon library (shares components/IconLibrary.astro)
  pages/library/loaders.astro  Loader library
  pages/library/effects.astro  Text effect library
  pages/docs/                  Docs (Markdown in src/content/docs)
  pages/api/                   Server routes: license unlock/status/lock, gated full download
  pages/r/                     shadcn registry: /r/index.json (static) and /r/<name>.json (Pro needs a key)
  pages/skill.md.ts            Agent skill, generated from the catalog
  lib/registry-core.js         Registry item builder shared by the routes, skill and tests
  lib/server/                  Polar client, signed sessions, rate limiting (server only)
  components/Customizer.astro  Color / stroke / size / speed customizer (scripts/customizer.ts)
scripts/
  gen-icon-index.mjs           Regenerates the icon, loader and effect indexes
  icon-sheet.mjs               Renders icon state sheets to PNG for review
  loader-sheet.mjs             Renders loader phase sheets; flags loop seams and jumps
  e2e-license.mjs              End-to-end license test against the built server + mock Polar
tests/                         Unit tests: icons, loaders, effects, license logic, registry/CLI/MCP
```

## Commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Astro dev server on http://localhost:4321 (`astro dev --background` also works) |
| `npm run build` | Static pages + Node server in `dist/` |
| `npm start` | Run the production server: `node ./dist/server/entry.mjs` |
| `npm test` | Unit tests (catalog, metadata, timing validation, every loader and effect, license logic) |
| `npm run check` | `astro check` type checking |
| `npm run test:e2e` | After a build: unlock/download flow against a mock Polar API |
| `npm run demo:mock-polar` | Run the built site with the mock Polar API for manual testing (key `MG-VALID-KEY-0001`) |

Review tools (these write PNGs, so put the output in `tmp/`, which is gitignored):

```sh
node scripts/gen-icon-index.mjs                      # after adding/removing an icon, loader or effect
node scripts/icon-sheet.mjs copy check bell          # chosen icons, every state
node scripts/icon-sheet.mjs --all --grid             # all icons, compact grid
node scripts/icon-sheet.mjs --category media         # one category
node scripts/icon-sheet.mjs --pack unique --all --grid   # the unique pack
node scripts/loader-sheet.mjs --all --grid           # all loaders, still frame + 4 phases
```

## Adding to a pack

1. Add a file to `packages/morpcons/src/icons/`, `unique/`, `loaders/` or `effects/` (copy a nearby one; for unique icons start from `unique/egg-chick.js`).
2. Run `node scripts/gen-icon-index.mjs`.
3. Run `npm test`. The icon engine rejects bad timing (delay + span > 1, unknown parts, invalid transition keys), and the tests check metadata, loop seams and that effects always show the real value.
4. Render a sheet and look at it before shipping.

## Configuration

Copy `.env.example` to `.env`. With no Polar values the site runs in **demo mode**: free items work, Buy buttons are disabled with a note, and license unlock says it isn't available yet.

| Variable | Where | Purpose |
| --- | --- | --- |
| `POLAR_SERVER`, `POLAR_ACCESS_TOKEN`, `POLAR_ORGANIZATION_ID`, `POLAR_BENEFIT_ID` | server | License key validation with Polar |
| `SESSION_SECRET` | server | Signs the unlock session cookie |
| `MG_PRIVATE_DIR` | server | Folder holding `morpcons-full-<version>.zip` (never under `public/`) |
| `TRUST_PROXY` | server | Read client IPs from proxy headers for rate limiting |
| `PUBLIC_POLAR_CHECKOUT_*_URL`, `PUBLIC_POLAR_PORTAL_URL`, `PUBLIC_PRICE_*`, `PUBLIC_TEAM_SEATS`, `PUBLIC_SITE_URL` | build | Checkout links, prices and site URL shown on the site |

Full setup (products, benefits, checkout links, sandbox, production, hosting) is in [`src/content/docs/polar-setup.md`](src/content/docs/polar-setup.md), served at `/docs/polar-setup`.

## Tools

| Tool | Docs | Pro items |
| --- | --- | --- |
| CLI: `npx morpcons add copy loader-ring effect-roll` | `/docs/cli` | `MORPCONS_LICENSE_KEY` |
| shadcn registry: `/r/<name>.json` | `/docs/shadcn` | `Authorization: Bearer <key>` |
| MCP server: `npx morpcons mcp` | `/docs/mcp` | `MORPCONS_LICENSE_KEY` (for source) |
| Agent skill: `/skill.md`, `npx morpcons skill` | `/docs/skill` | — |

Pro registry requests are checked with Polar on the server. Validated keys are cached by SHA-256 hash for 10 minutes, and unknown keys count against the unlock rate limit. Set `DEFAULT_REGISTRY` in `packages/morpcons/bin/cli.js` to the production URL before publishing. Until then the CLI needs `MORPCONS_REGISTRY` or `--registry`.

## How unlocking works

- The license key is checked on the server against Polar. The browser gets a signed, HTTP-only session cookie. The raw key is never stored in localStorage, URLs or logs.
- Key attempts and downloads are rate limited.
- The full ZIP is streamed by `/api/download/full` only after a fresh entitlement check, from `MG_PRIVATE_DIR`. It is never a public static file.
- Polar secrets stay on the server. Only the `PUBLIC_*` values reach the client.
- There is no license check inside the distributed code. The site previews paid items, so their definitions ship in the site bundle; what's gated is the install code, the license and the full download.

## Status

Done: the engine, all 200 icons, 60 loaders and 15 text effects, the library, docs, homepage and customizer.

Still to do (phase 6):
- A release script that builds the free ZIP (`public/downloads/morpcons-free-0.3.0.zip`, linked from the site) and the full ZIP (into `MG_PRIVATE_DIR`). Until it exists, the free download link is a 404 and the full download returns `missing_release`.
- A gated per-icon source route.
- A gating check that scans `dist/client` for private ZIPs and secrets.
- Final QA.

Planned for v1.1: a CLI that installs Pro items with a license key.

## Hosting

Pages are prerendered. The license and download routes need a Node server (`@astrojs/node`, standalone). Deploy to any Node 22+ host, keep the private release folder on the server outside `public/`, and serve over HTTPS. See `/docs/polar-setup#hosting-requirements`.
