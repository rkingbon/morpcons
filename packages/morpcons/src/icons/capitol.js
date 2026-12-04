/** @mc-source  Capitol: idle ↔ session — a flag runs up the dome mast and the front columns light up as solid pillars. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, polygon, rect } from '../shapes.js';

const flag = (y) => polygon([12, y], [15.5, y + 1.25], [12, y + 2.5]);
const COLS = [5.5, 9.5, 14.5, 18.5];

const cols = {};
const colOn = {};
COLS.forEach((x, i) => {
  cols[`c${i}`] = { d: rect(x - 0.5, 14.5, 1, 4.5, 0.5), session: { fill: 1 } };
  colOn[`c${i}`] = { delay: 0.45 + i * 0.08, span: 0.3 };
});

export default registerMorpCon(defineMorpCon({
  name: 'capitol',
  title: 'Capitol',
  category: 'architecture',
  tier: 'paid',
  tags: ['capitol', 'government', 'parliament', 'dome', 'civic'],
  states: ['idle', 'session'],
  duration: 650,
  parts: {
    dome: { d: 'M 7 10.5 A 5 4.5 0 0 1 17 10.5' },
    mast: { d: line(12, 6, 12, 2) },
    roof: { d: line(3.5, 10.5, 20.5, 10.5) },
    lintel: { d: line(4, 12.5, 20, 12.5) },
    base: { d: line(3, 21, 21, 21) },
    ...cols,
    flag: { d: flag(4.5), opacity: 0, session: { d: flag(2), opacity: 1 } },
  },
  transitions: {
    'idle>session': {
      flag: { span: 0.6, ease: 'out' },
      ...colOn,
    },
    'session>idle': {
      ...Object.fromEntries(COLS.map((_, i) => [`c${i}`, { span: 0.4 }])),
      flag: { delay: 0.3, span: 0.6, ease: 'in' },
    },
  },
}));
