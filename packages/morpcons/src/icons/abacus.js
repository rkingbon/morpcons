/** @mc-source  Abacus: reset ↔ counted — big beads slide along the three rods from the left side to the right, one rod at a time. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, rect } from '../shapes.js';

const RODS = [7, 12, 17];
// [start x positions] → [counted x positions] per rod
const BEADS = [
  [[7.2, 10.8], [7.2, 16.8]],
  [[7.2], [16.8]],
  [[7.2, 10.8], [13.2, 16.8]],
];
const bead = (cx, cy) => rect(cx - 1.6, cy - 1.1, 3.2, 2.2, 1.1);
const parts = { frame: { d: rect(3, 3, 18, 18, 2) } };
const timing = {};
RODS.forEach((y, r) => {
  parts[`rod${r}`] = { d: line(3, y, 21, y) };
  const [from, to] = BEADS[r];
  from.forEach((x0, i) => {
    const k = `b${r}${i}`;
    parts[k] = { d: bead(x0, y), fill: 1, counted: { d: bead(to[i], y) } };
    timing[k] = { delay: r * 0.22 + (from.length - 1 - i) * 0.04, span: 0.5, ease: 'outBack' };
  });
});

export default registerMorpCon(defineMorpCon({
  name: 'abacus',
  title: 'Abacus',
  category: 'math',
  tier: 'paid',
  tags: ['abacus', 'counting', 'beads', 'arithmetic', 'learning'],
  states: ['reset', 'counted'],
  duration: 860,
  parts,
  timing,
}));
