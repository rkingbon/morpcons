# MorpCons

**Icons that morph between states.** 200 animated icons, plus bonus packs of 88 unique icons (objects that transform into other objects), 60 loaders and 15 text effects, for React, Vue and plain HTML on one dependency-free core. This repo holds the `morpcons` npm package and the Astro site that sells it: homepage, live library, docs, tools and Polar license-key unlock.

```bash
npm install morpcons
```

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

Current version: **0.3.0** (preview) on npm as [`morpcons`](https://www.npmjs.com/package/morpcons). The unique pack and the CLI/MCP tools are in this repo but not published yet. See [Publishing to npm](#publishing-to-npm).

## Repository layout

```text
packages/morpcons/             The npm package (workspace)
  src/core.js                  Icon morph engine: parts, states, timing, transitions; VERSION
  src/shapes.js                Path builders, incl. blob()/resample()/align() for identity morphs
  src/loader.js                Loader engine: frame(p) per cycle, offscreen pause, reduced motion
  src/text.js                  Text effect engine: screen-reader copy + animated layer
  src/element.js               <morp-con> web component
  src/loader-element.js        <morp-loader> web component
  src/text-element.js          <morp-text> web component
  src/react.js, src/vue.js     React / Vue wrappers (MorpCon, MorpLoader, MorpText)
  src/icons/*.js               200 icons        (+ generated index.js)
  src/unique/*.js              88 unique icons  (+ generated index.js)
  src/loaders/*.js             60 loaders       (+ generated index.js)
  src/effects/*.js             15 text effects  (+ generated index.js)
  bin/                         `npx morpcons` CLI (add, list, search, skill) and MCP server (mcp)
  types/                       TypeScript declarations
src/                           The Astro site
  pages/index.astro            Homepage
  pages/library.astro          Icon library        } both use components/IconLibrary.astro
  pages/library/unique.astro   Unique icon library }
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
  gen-icon-index.mjs           Regenerates the icon, unique, loader and effect indexes
  icon-sheet.mjs               Renders icon state sheets to PNG for review
  loader-sheet.mjs             Renders loader phase sheets; flags loop seams and jumps
  set-version.mjs              Sets the version in every place it lives
  check-release.mjs            Pre-publish checklist (runs automatically before npm publish)
  check-plan.mjs               Validates the icon master plan in plan/
  e2e-license.mjs              End-to-end license test against the built server + mock Polar
tests/                         Unit tests: icons, unique, loaders, effects, license, registry/CLI/MCP
```

## Commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Astro dev server on http://localhost:4321 (`astro dev --background` also works) |
| `npm run build` | Static pages + Node server in `dist/` |
| `npm start` | Run the production server: `node ./dist/server/entry.mjs` |
| `npm test` | Unit tests (catalogs, metadata, every transition, loaders, effects, license, tools) |
| `npm run check` | `astro check` type checking |
| `npm run test:e2e` | After a build: unlock/download flow against a mock Polar API |
| `npm run demo:mock-polar` | Run the built site with the mock Polar API for manual testing (key `MG-VALID-KEY-0001`) |
| `npm run version:set <x.y.z\|patch\|minor\|major>` | Set the package version everywhere |
| `npm run release:check` | Run the pre-publish checklist without publishing |
| `npm run release:npm` | Publish `morpcons` to npm (runs the checklist first) |
| `npm run plan:check` | Validate the 2,018-icon master plan in `plan/` |
| `npm run release:polar` | Build the private ZIP and add it to the shared Polar File Downloads benefit |

Review tools (these write PNGs, so put the output in `tmp/`, which is gitignored):

```sh
node scripts/gen-icon-index.mjs                          # after adding/removing any item
node scripts/icon-sheet.mjs copy check bell              # chosen icons, every state
node scripts/icon-sheet.mjs --all --grid                 # all icons, compact grid
node scripts/icon-sheet.mjs --category media             # one category
node scripts/icon-sheet.mjs --pack unique --all --grid   # the unique pack
node scripts/loader-sheet.mjs --all --grid               # all loaders, still frame + 4 phases
```

## Adding to a pack

1. Add a file to `packages/morpcons/src/icons/`, `unique/`, `loaders/` or `effects/` (copy a nearby one; for unique icons start from `unique/egg-chick.js`).
2. Run `node scripts/gen-icon-index.mjs`.
3. Run `npm test`. The icon engine rejects bad timing (delay + span > 1, unknown parts, invalid transition keys), and the tests check metadata, that every transition lands on its target, loop seams, and that effects always show the real value.
4. Render a sheet and look at it before shipping.

## Publishing to npm

You only need to remember one thing: **`npm run release:npm`**. It runs the release checklist first and refuses to publish if anything is off.

**First time on this machine:**

```bash
npm login            # opens the browser; use the account that owns "morpcons"
npm whoami           # check you're logged in
```

**Every release:**

```bash
npm run version:set minor     # 0.3.0 → 0.4.0 (patch for fixes, minor for new icons/features)
npm install                   # refresh the lockfile with the new version
npm run release:check         # optional dry run of the checklist
npm run release:npm           # checklist + publish (add --otp=123456 if you use 2FA codes)
```

After publishing, commit and tag it so you can find each release later:

```bash
git add -A
git commit -m "release: morpcons 0.4.0"
git tag v0.4.0
git push && git push --tags
```

**What the checklist checks** (`scripts/check-release.mjs`; `release:npm` runs it, then builds and publishes the free-only package. A plain `npm publish` is refused because the workspace package is `private`):

| Check | If it fails |
| --- | --- |
| The version matches in `package.json`, `core.js` and the site's dependency | `npm run version:set <version>` |
| The version isn't already on npm (npm never lets you reuse a version) | `npm run version:set patch` |
| Every pack's `index.js` lists exactly the files on disk | `node scripts/gen-icon-index.mjs` |
| The CLI has a production registry URL | Set `DEFAULT_REGISTRY` in `packages/morpcons/bin/cli.js` to your site (`https://…`), or publish without it using `MORPCONS_SKIP_REGISTRY_CHECK=1` |
| All tests pass | `npm test` and fix what fails |

It also prints what will ship (free and Pro counts per pack). To see the exact file list, run `npm pack --dry-run -w morpcons`.

**Things to know:**
- A published version can't be changed. Fix mistakes by publishing a new patch version.
- You can unpublish a version only within 72 hours of publishing it. After that, use `npm deprecate morpcons@<version> "reason"`.
- `release:npm` publishes a **free-only** build (`scripts/build-npm.mjs` → `dist-npm/`): Pro items are replaced by stubs that throw a helpful error, and the build fails if any Pro source slips in. Pro items reach customers only through the license-checked CLI and registry. The workspace package is `private`, so a plain `npm publish` can't ship Pro source by accident.
- Deploy the site with the same version so the docs, registry and skill match the package.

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
| CLI: `npx morpcons add copy egg-chick loader-ring effect-roll` | `/docs/cli` | `MORPCONS_LICENSE_KEY` |
| shadcn registry: `/r/<name>.json` | `/docs/shadcn` | `Authorization: Bearer <key>` |
| MCP server: `npx morpcons mcp` | `/docs/mcp` | `MORPCONS_LICENSE_KEY` (for source) |
| Agent skill: `/skill.md`, `npx morpcons skill` | `/docs/skill` | — |

Pro registry requests are checked with Polar on the server. Validated keys are cached by SHA-256 hash for 10 minutes, and unknown keys count against the unlock rate limit. The CLI reads its registry from `DEFAULT_REGISTRY` in `packages/morpcons/bin/cli.js`, `MORPCONS_REGISTRY`, or `--registry`.

## How unlocking works

- The license key is checked on the server against Polar. The browser gets a signed, HTTP-only session cookie. The raw key is never stored in localStorage, URLs or logs.
- Key attempts and downloads are rate limited.
- The full ZIP is streamed by `/api/download/full` only after a fresh entitlement check, from `MG_PRIVATE_DIR`. It is never a public static file.
- Polar secrets stay on the server. Only the `PUBLIC_*` values reach the client.
- Public interactive demos use free artwork. The Full set cards use PNG thumbnails of Pro samples. The Library checks the session with Polar before serving Pro catalog pages or their animation modules and marks those responses private.
- The distributed npm package includes the Pro definitions and has no runtime license check.

## Status

Done: the engine, 200 icons, 88 unique icons, 60 loaders, 15 text effects, the library, docs, homepage, customizer, CLI, MCP server, agent skill and shadcn registry.

Planned: **2,018 more icons** (404 free) across 45 categories, listed with states and motion in [`plan/`](plan/README.md). The category taxonomy is in `src/lib/categories.js`; the existing 200 icons already use it.

Still to do:
- Draw the planned icons in waves (see `plan/README.md`).
- Publish a new version with the unique pack and the CLI (see [Publishing to npm](#publishing-to-npm)), after setting `DEFAULT_REGISTRY`.
- A release script for the free ZIP (`public/downloads/morpcons-free-<version>.zip`, linked from the site). The link returns 404 until that ZIP is deployed.
- A gating check that scans `dist/client` for private ZIPs and secrets.
- Polish pass on the weaker unique icons (bee-flower, plug-socket, book-bird, wallet-open, kernel-popcorn).
- Final QA.

## Hosting

Pages are prerendered. The license, download and Pro registry routes need a Node server (`@astrojs/node`, standalone). Deploy to any Node 22+ host, keep the private release folder on the server outside `public/`, and serve over HTTPS. See `/docs/polar-setup#hosting-requirements`.
