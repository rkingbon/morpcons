# MorpCons icon master plan: brief for planning

We're planning **2000+ new MorpCons** across 45 categories. This step is **planning only**: no drawing, no code. You write JSON files that list each icon's concept, states and motion. Artists will draw from this list later, so every entry must be concrete enough to draw.

## What a MorpCon is

A 24×24 outline icon (stroke 2, round caps, Lucide/Feather-like proportions) that **morphs between named states** when its state changes. Examples from the existing set:

- `copy`: idle → done (second sheet slides behind, a check draws in)
- `menu`: menu → close (three bars rotate into an X)
- `download`: idle → loading → done (arrow drops, ring spins, check)
- `heart`: idle → liked (fills with a pop and a small burst)
- `lock`: locked → unlocked (shackle lifts and swings)
- `wifi`: on → off (a slash draws across, arcs dim)

Read `plan/existing.txt` (all 288 existing icons with categories and states) and the category list with what each covers in `src/lib/categories.js`.

## Rules for every entry

1. **Every icon needs a real state change** that makes sense in a UI: on/off, open/closed, empty/full, idle/active/done, locked/unlocked, play/pause, low/high, added, sent, muted, connected, error. Prefer states a developer would actually set from app state. 2 states is normal; 3–4 only when there is a natural sequence (idle → loading → done, low → mid → high).
2. **No duplicates.** Not of an existing icon (check `plan/existing.txt` by concept, not just by name: `shopping-cart` duplicates the existing `cart`), not within your files, and not across categories you own. If a concept fits two categories, put it in one only.
3. **Distinct concepts, not variants.** Don't pad with near-copies (`arrow-up`, `arrow-up-thin`, `arrow-up-bold`). Directional families are fine only when each is a real, commonly needed icon (e.g. separate `arrow-up-right` and `arrow-down-left` only if both are useful). Prefer breadth: think about what product teams actually need in dashboards, apps, e-commerce, dev tools, health apps, travel apps, games.
4. **Drawable at 24px in outline style.** If it can't be drawn recognisably in ~2–6 strokes, pick something else.
5. **Original concepts.** Don't copy any icon set's names list wholesale; think from use cases. Generic names are fine (everyone has a `camera`).
6. **Names:** kebab-case, short, the object first (`cup-hot`, not `hot-cup`), unique across the whole plan. Titles in Title Case.
7. **Free tier:** mark about **20%** of each category `"free"` (e.g. 9 of 46): the most commonly needed ones. The rest `"paid"`.

## Output

One file per category: `plan/icons/<category-id>.json`, exactly this shape:

```json
{
  "category": "creatures",
  "icons": [
    {
      "name": "cat",
      "title": "Cat",
      "states": ["sitting", "stretching"],
      "motion": "the back arches up and the tail lifts into a curve; ears flick",
      "tags": ["cat", "pet", "kitten", "animal", "feline"],
      "tier": "free"
    }
  ]
}
```

- **46 icons per category** (allowed range 40–60; go higher for broad categories, never pad narrow ones).
- `motion`: one line saying what moves between the states, concrete enough for an animator.
- `tags`: 4–8 lowercase search words (synonyms and use cases).
- Valid JSON only (no comments, no trailing commas).

## Check your work

```bash
node scripts/check-plan.mjs --summary
```

It validates every file in `plan/icons/` (including other people's, which may be in progress). Fix every error that mentions **your** categories: duplicates with existing icons, bad shapes, counts, free share. Also read the near-duplicate warnings for your names and decide. Other planners work in parallel on other categories; only touch your own files.

## Final report

Short: your files, the count per category, and any concept you weren't sure where to place.
