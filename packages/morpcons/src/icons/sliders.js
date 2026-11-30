/** @mc-source  Sliders: a ↔ b — three knobs glide along their tracks to new positions. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line } from '../shapes.js';

const rows = [5, 12, 19];
const A = [15, 8, 13];
const B = [8, 16, 17];
const G = 2.6; // track gap on each side of a knob

const parts = {};
const timing = {};
rows.forEach((y, i) => {
  const at = (x) => ({ l: line(3, y, x - G, y), r: line(x + G, y, 21, y), k: line(x, y - 2.5, x, y + 2.5) });
  const a = at(A[i]);
  const b = at(B[i]);
  parts[`left${i}`] = { d: a.l, b: { d: b.l } };
  parts[`right${i}`] = { d: a.r, b: { d: b.r } };
  parts[`knob${i}`] = { d: a.k, b: { d: b.k } };
  for (const k of ['left', 'right', 'knob']) timing[`${k}${i}`] = { delay: i * 0.1, span: 0.8, ease: 'outBack' };
});

export default registerMorpCon(defineMorpCon({
  name: 'sliders',
  title: 'Sliders',
  category: 'workshop',
  tier: 'paid',
  tags: ['sliders', 'settings', 'adjust', 'filters', 'controls', 'preferences', 'equalizer', 'tune'],
  states: ['a', 'b'],
  duration: 560,
  parts,
  timing,
}));
