# MotiveGrids

**Animated scenes for real-world software.** A premium collection of animated, code-ready workflow scenes for developers, plus the Astro site that sells it: homepage, live Library, docs, and Polar license-key unlock.

## Repository layout

```text
packages/motivegrids/        The distributable package (framework-agnostic core + wrappers)
  src/core.js                createScene(), registry, theming, playback
  src/element.js             <motive-scene> custom element
  src/react.js, src/vue.js   React / Vue wrappers (reuse the core)
  src/anim.js                timing helpers used by scenes
  src/scenes/*.js            the 12 scenes (+ index.js)
  types/                     TypeScript declarations
examples/                    vanilla (import map), react-vite, vue-vite
src/                         The Astro site
  pages/index.astro          sales homepage
  pages/library/             Library + scene detail pages
  pages/docs/                docs (Markdown in src/content/docs) + generated scene reference
  pages/api/                 server routes: license unlock/status/lock, gated source & ZIP
  lib/server/                Polar client, signed sessions, rate limiting (server only)
scripts/
  build-release.mjs          builds release ZIPs (free → public/downloads, full → release/private)
  check-gating.mjs           verifies nothing paid/secret is in the public build
  e2e-license.mjs            end-to-end license test against the built server + mock Polar
tests/                       unit tests (license logic, sessions, rate limit, all scenes render)
```

## Commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Astro dev server (`astro dev --background` also works) |
| `npm run release` | Build `release/motivegrids-free-0.1.0.zip` (copied to `public/downloads/`) and `release/private/motivegrids-full-0.1.0.zip` |
| `npm run build` | `release` + `astro build` (static pages + Node server in `dist/`) |
| `npm start` | Run the production server: `node ./dist/server/entry.mjs` |
| `npm test` | Unit tests |
| `npm run check:gating` | After a build: scan `dist/client` for paid source, private ZIPs and secrets |
| `npm run test:e2e` | After a build: unlock/download flow against a mock Polar API |
| `npm run demo:mock-polar` | Run the built site with the mock Polar API for manual UI testing (key `MG-VALID-KEY-0001`) |

`/dev/playground?scene=<id>` shows a scene in light and dark side by side (`&t=<ms>` renders one frame).

## Configuration

Copy `.env.example` to `.env`. With no Polar values the site runs in **demo mode**: free scenes work, Buy buttons are disabled with a note, and license unlock says it isn't available. Full setup (products, benefits, checkout links, sandbox, production, hosting) is in [`src/content/docs/polar-setup.md`](src/content/docs/polar-setup.md), served at `/docs/polar-setup`.

## Hosting

Pages are prerendered. The license and download routes need a Node server (`@astrojs/node`, standalone). Deploy to any Node 22+ host, keep `release/private/` on the server, and serve over HTTPS. See `/docs/polar-setup#hosting-requirements`.
