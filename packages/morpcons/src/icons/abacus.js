/** @mc-source  Abacus: reset ↔ counted — beads on three rods slide across to the other side, one rod at a time. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, rect } from '../shapes.js';

const RODS = [7, 12, 17];
const MOVES = [[1], [0, 1], [1]]; // which beads on each rod get counted
const bead = (cx, cy) => rect(cx - 1.3, cy - 1, 2.6, 2, 1);
const parts = { frame: { d: rect(2.5, 3, 19, 18, 2) } };
const timing = {};
RODS.forEach((y, r) => {
  parts[`rod${r}`] = { d: line(2.5, y, 21.5, y) };
  [0, 1].forEach((i) => {
    const k = `b${r}${i}`;
    const x0 = 7 + i * 4.6;
    const moved = MOVES[r].includes(i);
    const x1 = moved ? 17 - (MOVES[r].length - 1 - MOVES[r].indexOf(i)) * 4.6 : x0;
    parts[k] = { d: bead(x0, y), fill: 1, counted: { d: bead(x1, y) } };
    timing[k] = { delay: r * 0.22 + (1 - i) * 0.05, span: 0.4, ease: 'outBack' };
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
