/** @mc-source  Apartments: vacant ↔ occupied — the window squares on the block light up one by one from the bottom. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, rect } from '../shapes.js';

const ROWS = [16.5, 12, 7.5]; // bottom first
const COLS = [8.5, 15.5];
const wins = {};
const on = {};
const off = {};
let i = 0;
ROWS.forEach((y, r) => COLS.forEach((x, c) => {
  const k = `w${r}${c}`;
  const n = i++;
  wins[k] = { d: rect(x - 0.75, y - 0.75, 1.5, 1.5, 0.3), origin: [x, y], fill: 1, opacity: 0.3, occupied: { opacity: 1 } };
  on[k] = { delay: n * 0.11, span: 0.35, ease: 'out', pop: 0.35 };
  off[k] = { delay: (5 - n) * 0.07, span: 0.6 };
}));

export default registerMorpCon(defineMorpCon({
  name: 'apartments',
  title: 'Apartments',
  category: 'architecture',
  tier: 'free',
  tags: ['apartments', 'flats', 'housing', 'residential', 'condo', 'rent'],
  states: ['vacant', 'occupied'],
  duration: 650,
  parts: {
    block: { d: rect(4, 3, 16, 18, 2) },
    divider: { d: line(12, 3, 12, 21) },
    ...wins,
  },
  transitions: { 'vacant>occupied': on, 'occupied>vacant': off },
}));
