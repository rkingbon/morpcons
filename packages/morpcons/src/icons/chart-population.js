/** @mc-source  Population Pyramid: narrow ↔ wide — mirrored bars push out from the centre spine on both sides, bottom row first. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line } from '../shapes.js';

const rows = [6, 12, 18];
const narrow = [1, 2, 3.5];
const wide = [2.5, 4.5, 6.5];
const parts = { spine: { d: line(12, 3, 12, 21) } };
rows.forEach((y, i) => {
  parts[`l${i}`] = { d: line(8.5, y, 8.5 - narrow[i], y), wide: { d: line(8.5, y, 8.5 - wide[i], y) } };
  parts[`r${i}`] = { d: line(15.5, y, 15.5 + narrow[i], y), wide: { d: line(15.5, y, 15.5 + wide[i], y) } };
});
const grow = {};
const shrink = {};
rows.forEach((_, i) => {
  grow[`l${i}`] = grow[`r${i}`] = { delay: (2 - i) * 0.14, span: 0.6, ease: 'outBack' };
  shrink[`l${i}`] = shrink[`r${i}`] = { delay: i * 0.14, span: 0.6, ease: 'inOut' };
});

export default registerMorpCon(defineMorpCon({
  name: 'chart-population',
  title: 'Population Pyramid',
  category: 'data-visuals',
  tier: 'paid',
  tags: ['population', 'pyramid', 'demographics', 'age', 'mirror'],
  states: ['narrow', 'wide'],
  duration: 600,
  parts,
  transitions: { 'narrow>wide': grow, 'wide>narrow': shrink },
}));
