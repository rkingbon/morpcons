/** @mc-source  Braille: idle ↔ reading — the six-dot cell raises its dots one by one, top to bottom, column by column. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle } from '../shapes.js';

const COLS = [8, 16];
const ROWS = [4.5, 12, 19.5];
// Reading the letter "r": dots 1, 2, 3, 5 raised.
const raised = [1, 1, 1, 0, 1, 0];
const dots = {};
let i = 0;
for (const x of COLS) for (const y of ROWS) {
  const up = raised[i];
  dots[`d${i}`] = { d: circle(x, y, 2), origin: [x, y], reading: { fill: up ? 1 : 0 } };
  i++;
}

export default registerMorpCon(defineMorpCon({
  name: 'braille',
  title: 'Braille',
  category: 'inclusive',
  tier: 'free',
  tags: ['braille', 'blind', 'tactile', 'reading', 'dots', 'low vision'],
  states: ['idle', 'reading'],
  duration: 640,
  parts: {
    ...dots,
  },
  transitions: {
    'idle>reading': {
      ...Object.fromEntries(Object.keys(dots).map((k, j) => [k, { delay: j * 0.12, span: 0.4, pop: 0.3, ease: 'out' }])),
    },
    'reading>idle': {
      ...Object.fromEntries(Object.keys(dots).map((k, j) => [k, { delay: j * 0.05, span: 0.5 }])),
    },
  },
}));
