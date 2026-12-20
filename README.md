# MorpCons

**Open-source icons that morph between states.** Animated icons (including ones that transform into other objects, like egg → chick), loaders and text effects for React, Vue and plain HTML, on one dependency-free core. MIT licensed.

This repo holds the `morpcons` npm package and the Astro site: homepage, live library, docs and tools.

```bash
npm install morpcons
```

```jsx
import { MorpCon } from 'morpcons/react';
import 'morpcons/icons/copy';

<MorpCon name="copy" state={copied ? 'done' : 'idle'} />
```

| Pack | Use it as |
| --- | --- |
| Icons | `<MorpCon>`, `<morp-con>`, `createMorpCon()` |
| Brands (social logos) | Same as icons, imported from `morpcons/social/<name>` |
| Loaders | `<MorpLoader>`, `<morp-loader>`, `createLoader()` |
| Text effects | `<MorpText>`, `<morp-text>`, `createTextEffect()` |

Everything is free for any project, commercial or not. See [LICENSE](LICENSE).

## Contributing

Contributions are welcome: new icons, fixes, docs and tooling. Read [CONTRIBUTING.md](CONTRIBUTING.md), then open a pull request. Every pull request is reviewed by the maintainer before it's merged.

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
  src/icons/*.js               Icons           (+ generated index.js)
  src/social/*.js              Brand logos     (+ generated index.js)
  src/loaders/*.js             Loaders         (+ generated index.js)
  src/effects/*.js             Text effects    (+ generated index.js)
  bin/                         `npx morpcons` CLI (add, list, search, skill) and MCP server (mcp)
  types/                       TypeScript declarations
src/                           The Astro site (fully static)
  pages/index.astro            Homepage
  pages/library.astro          Icon library (components/IconLibrary.astro)
  pages/library/loaders.astro  Loader library
  pages/library/effects.astro  Text effect library
  pages/docs/                  Docs (Markdown in src/content/docs)
  pages/r/                     shadcn registry: /r/index.json and /r/<name>.json
  pages/skill.md.ts            Agent skill, generated from the catalog
  lib/featured.js              Small hand-picked set the homepage and docs load in the browser
  lib/registry-core.js         Registry item builder shared by the routes, skill and tests
  components/Customizer.astro  Color / stroke / size / speed customizer (scripts/customizer.ts)
scripts/
  gen-icon-index.mjs           Regenerates the icon, social, loader and effect indexes
  icon-sheet.mjs               Renders icon state sheets to PNG for review
  loader-sheet.mjs             Renders loader phase sheets; flags loop seams and jumps
  set-version.mjs              Sets the version in every place it lives
  check-release.mjs            Pre-publish checklist (runs before npm publish)
  check-plan.mjs               Validates the icon master plan in plan/
tests/                         Unit tests: icons, loaders, effects, registry/CLI/MCP
```

## Commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Astro dev server on http://localhost:4321 (`astro dev --background` also works) |
| `npm run build` | Build the static site into `dist/` |
| `npm run preview` | Serve the built site locally |
| `npm test` | Unit tests (catalogs, metadata, every transition, loaders, effects, tools) |
| `npm run check` | `astro check` type checking |
| `npm run version:set <x.y.z\|patch\|minor\|major>` | Set the package version everywhere |
| `npm run release:check` | Run the pre-publish checklist without publishing |
| `npm run release:npm` | Publish `morpcons` to npm (runs the checklist first) |
| `npm run plan:check` | Validate the icon master plan in `plan/` |

Review tools (these write PNGs, so put the output in `tmp/`, which is gitignored):

```sh
node scripts/gen-icon-index.mjs                          # after adding/removing any item
node scripts/icon-sheet.mjs copy check bell              # chosen icons, every state
node scripts/icon-sheet.mjs --all --grid                 # all icons, compact grid
node scripts/icon-sheet.mjs --category media             # one category
node scripts/loader-sheet.mjs --all --grid               # all loaders, still frame + 4 phases
```

## Configuration

Copy `.env.example` to `.env`. The only setting is `PUBLIC_SITE_URL`, the site's public URL (used for canonical links and the registry URLs in the docs).

## Publishing to npm

**First time on this machine:**

```bash
npm login            # use the account that owns "morpcons"
npm whoami
```

**Every release:**

```bash
npm run version:set minor     # patch for fixes, minor for new icons/features
npm install                   # refresh the lockfile with the new version
npm run release:check         # optional dry run of the checklist
npm run release:npm           # checklist + publish packages/morpcons (add --otp=123456 for 2FA)
git commit -am "release: morpcons x.y.z" && git tag vx.y.z && git push && git push --tags
```

The checklist (`scripts/check-release.mjs`) checks that the version matches everywhere and isn't on npm yet, that every pack's `index.js` matches the files on disk, that the CLI has a production registry URL (`DEFAULT_REGISTRY` in `packages/morpcons/bin/cli.js`, or skip with `MORPCONS_SKIP_REGISTRY_CHECK=1`), and that the tests pass. To see the exact file list, run `npm pack --dry-run -w morpcons`.

## Tools

| Tool | Docs |
| --- | --- |
| CLI: `npx morpcons add copy egg-chick loader-ring effect-roll` | `/docs/cli` |
| shadcn registry: `/r/<name>.json` | `/docs/shadcn` |
| MCP server: `npx morpcons mcp` | `/docs/mcp` |
| Agent skill: `/skill.md`, `npx morpcons skill` | `/docs/skill` |

The CLI reads its registry from `DEFAULT_REGISTRY` in `packages/morpcons/bin/cli.js`, `MORPCONS_REGISTRY`, or `--registry`.

## Hosting

The site is fully static. Run `npm run build` and deploy `dist/` to any static host (GitHub Pages, Netlify, Cloudflare Pages, Vercel). Set `PUBLIC_SITE_URL` at build time.

## Roadmap

More icons are planned across the 45 categories, listed with states and motion in [`plan/`](plan/README.md). The category taxonomy is in `src/lib/categories.js`. Planned icons are a good place to start contributing.

## License

[MIT](LICENSE). Brand logos in `packages/morpcons/src/social/` are trademarks of their owners; their paths come from [Simple Icons](https://github.com/simple-icons/simple-icons) (CC0).
