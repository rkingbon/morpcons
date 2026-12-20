# Icon master plan

The concepts, states and motion for **2017 new MorpCons** (404 free) across the 45 categories in [`src/lib/categories.js`](../src/lib/categories.js). This is a plan only: none of these icons is drawn yet. Each entry becomes one file in `packages/morpcons/src/icons/` when it's drawn.

- `icons/<category>.json`: one file per category. Each entry has `name`, `title`, `states`, `motion` (what moves), `tags` and `tier`.
- `existing.txt`: the 288 icons that already exist (200 icons and 88 unique icons, since merged into the icon categories). The plan never repeats them.
- `BRIEF.md`: the rules the plan was written to.

Check the plan after any edit:

```bash
npm run plan:check   # duplicate names or concepts, bad entries, counts per category, free share
```

## Drawing it

The icons get drawn in waves: about 10 agents at a time, 25 icons each, roughly 8 waves, reviewed on contact sheets like the unique pack. A drawn icon keeps its planned `name`, `states`, `tier` and `category`. The plan stays as the record: `npm run plan:check` counts an entry as drawn once an icon with that name exists in the same category, and shows progress per category.

## Categories

| Category | id | Icons | Free | First few |
| --- | --- | --- | --- | --- |
| Inclusive design | `inclusive` | 46 | 9 | accessibility, wheelchair, sign-language, hearing-aid, … |
| Identity & login | `identity` | 46 | 9 | passkey, two-factor, id-card, avatar, … |
| AI & automation | `ai` | 46 | 9 | agent, prompt, workflow, automation, … |
| Creatures | `creatures` | 46 | 9 | cat, dog, paw, bird, … |
| Pointers & flow | `pointers` | 41 | 9 | arrow-diagonal, swap, merge, split, … |
| Architecture | `architecture` | 46 | 10 | office-building, factory, museum, schoolhouse, … |
| Data visuals | `data-visuals` | 46 | 9 | chart-area, chart-donut, chart-scatter, chart-stacked, … |
| Messaging & calls | `messaging` | 46 | 9 | conversation, call-missed, call-hold, call-transfer, … |
| Networks & signal | `networks` | 44 | 9 | server, ethernet, nfc, mobile-data, … |
| Selection & cursors | `cursors` | 43 | 9 | cursor, tap, grab, i-beam, … |
| Creative tools | `creative` | 46 | 9 | pen-tool, sketch, palette, swatches, … |
| Developer | `developer` | 46 | 9 | bug, api, webhook, deploy, … |
| Hardware | `hardware` | 44 | 9 | smartphone, tablet, smartwatch, cpu, … |
| Learning | `learning` | 40 | 8 | book, graduation-cap, notebook, quiz, … |
| Faces & feelings | `faces` | 46 | 9 | face-laugh, face-wink, face-cry, face-angry, … |
| Documents | `documents` | 43 | 9 | file-pdf, file-image, file-spreadsheet, file-code, … |
| Money & payments | `money` | 44 | 9 | coin, bank, savings-jar, invoice, … |
| Food & drink | `food` | 49 | 10 | coffee, tea, cutlery, cloche, … |
| Play & games | `games` | 46 | 9 | gamepad, joystick, arcade-machine, handheld, … |
| Household | `household` | 46 | 9 | sofa, bed, lamp, chandelier, … |
| Interface layout | `layout` | 46 | 9 | tabs, modal, accordion, dropdown, … |
| Type & numerals | `type` | 41 | 8 | number-badge, letter-badge, ampersand, alphabet, … |
| Shipping & delivery | `shipping` | 44 | 9 | warehouse, pallet, forklift, cargo-container, … |
| Inbox & email | `inbox` | 40 | 8 | outbox, compose, drafts, spam, … |
| Math & symbols | `math` | 44 | 9 | divide, multiply, equals, not-equal, … |
| Health & care | `health` | 46 | 9 | heart-rate, pill, syringe, stethoscope, … |
| Audio & video | `audio-video` | 46 | 9 | track-next, track-prev, fast-forward, rewind, … |
| Outdoors & plants | `outdoors` | 46 | 9 | tree, pine, flower, fruit-tree, … |
| Maps & location | `maps` | 46 | 9 | directions, navigation-arrow, pin-cluster, basemap, … |
| Alerts & status | `alerts` | 40 | 8 | siren, do-not-disturb, bell-snooze, system-alert, … |
| Users & teams | `people` | 46 | 9 | user, user-remove, user-check, user-block, … |
| Camera & photo | `camera` | 46 | 9 | aperture, flash, focus, face-detect, … |
| Lab & research | `lab` | 46 | 9 | flask, atom, microscope, telescope, … |
| Privacy & protection | `privacy` | 46 | 9 | safe, firewall, encrypt, incognito, … |
| Geometry | `geometry` | 46 | 9 | circle, square, triangle, hexagon, … |
| Retail & cart | `retail` | 42 | 9 | barcode, qr-code, discount, coupon, … |
| Community & reactions | `community` | 46 | 9 | follow, reaction-add, clap, badge, … |
| Fitness & sport | `fitness` | 46 | 9 | dumbbell, barbell, kettlebell, runner, … |
| Energy & ecology | `ecology` | 46 | 9 | recycle, solar-panel, wind-turbine, ev-charger, … |
| Text editing | `text` | 42 | 9 | bold, italic, underline, strikethrough, … |
| Dates & time | `time` | 40 | 9 | stopwatch, calendar-range, calendar-view, schedule, … |
| Workshop & utilities | `workshop` | 46 | 9 | wrench, hammer, screwdriver, toolbox, … |
| Vehicles | `vehicles` | 48 | 10 | car, bus, train, tram, … |
| Trips & leisure | `trips` | 46 | 9 | luggage, passport, boarding-pass, hotel, … |
| Sky & climate | `sky` | 46 | 9 | sun, moon, raindrops, snowfall, … |
