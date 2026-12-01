/** @mc-source  Bricks: empty ↔ stacked — bricks drop in row by row and stack into an offset wall. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { rect } from '../shapes.js';

const ROWS = [
  [[3, 9], [12, 9]], // bottom (always there)
  [[3, 4.5], [7.5, 9], [16.5, 4.5]],
  [[3, 9], [12, 9]],
];
const TOP = [15, 9, 3];

const parts = {};
const drop = {};
const lift = {};
ROWS.forEach((row, r) => row.forEach(([x, w], i) => {
  const k = `b${r}${i}`;
  const base = { d: rect(x, TOP[r], w, 6, 0.6) };
  if (r > 0) {
    Object.assign(base, { opacity: 0, y: -5, stacked: { opacity: 1, y: 0 } });
    drop[k] = { delay: (r - 1) * 0.38 + i * 0.07, span: 0.45, ease: 'out' };
    lift[k] = { delay: (2 - r) * 0.3 + i * 0.05, span: 0.45, ease: 'in' };
  }
  parts[k] = base;
}));

export default registerMorpCon(defineMorpCon({
  name: 'bricks',
  title: 'Bricks',
  category: 'architecture',
  tier: 'paid',
  tags: ['bricks', 'wall', 'masonry', 'build', 'construction'],
  states: ['empty', 'stacked'],
  duration: 650,
  parts,
  transitions: { 'empty>stacked': drop, 'stacked>empty': lift },
}));
