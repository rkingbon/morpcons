# Contributing to MorpCons

Thanks for helping. New icons, fixes to existing ones, docs and tooling are all welcome.

## How contributions are accepted

- Fork the repo, make your change on a branch, and open a pull request against `main`.
- Every pull request is reviewed by the maintainer. Nothing is merged without an approving review, and the maintainer may ask for changes or decline a pull request that doesn't fit the set.
- For a big change (a new pack, an engine change, a new category), open an issue first so we can agree on the approach before you spend time on it.

## Setup

You need Node 22 or newer.

```bash
npm install
npm run dev      # site on http://localhost:4321
npm test         # unit tests
```

## Adding an icon

1. Pick a name: kebab-case, short, object first (`cup-hot`, not `hot-cup`). Check `plan/` for planned icons; they already have a name, category and states.
2. Add `packages/morpcons/src/icons/<name>.js`. Copy a similar icon as a starting point (for an icon that turns into another object, start from `egg-chick.js`).
   - `category` must be one of the ids in `src/lib/categories.js`.
   - Give it a human `title`, at least 3 `tags`, and named `states` (the first is the default).
   - Draw on the 24×24 grid and keep 2px of padding.
3. Run `node scripts/gen-icon-index.mjs` to update the index.
4. Run `npm test`. The engine rejects bad timing and unknown parts; the tests check metadata and that every transition lands on its target state.
5. Render a sheet and look at it: `node scripts/icon-sheet.mjs <name> --out tmp/<name>.png`. Check every state at 48px and 20px.
6. Include the sheet (or a screenshot) in your pull request.

Loaders (`src/loaders/`) and text effects (`src/effects/`) follow the same steps; use `scripts/loader-sheet.mjs` for loaders.

## Pull request checklist

- [ ] `npm test` passes
- [ ] `npm run check` passes
- [ ] Generated `index.js` files are up to date (`node scripts/gen-icon-index.mjs`)
- [ ] New icons: a contact sheet or screenshot is attached
- [ ] Your work is your own, or its license allows MIT redistribution

## License

By contributing, you agree that your contributions are released under the [MIT license](LICENSE).
