/** @mc-source  Dot Matrix: idle ↔ scrolling — a letter shown in a 5×5 grid of dots scrolls left column by column as the next letter enters. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line } from '../shapes.js';

const FONT = {
  A: ['01110', '10001', '11111', '10001', '10001'],
  B: ['11110', '10001', '11110', '10001', '11110'],
  C: ['01111', '10000', '10000', '10000', '01111'],
  D: ['11110', '10001', '10001', '10001', '11110'],
};
// the message as a stream of columns (each column = 5 bits top to bottom), letters separated by a blank column
const STREAM = [];
for (const ch of 'ABCD') {
  for (let c = 0; c < 5; c++) STREAM.push(FONT[ch].map((row) => +row[c]));
  STREAM.push([0, 0, 0, 0, 0]);
}
const STEP = 190; // ms per column
const DIM = 0.14;
const PITCH = 4.5;
const X0 = 3;
const Y0 = 3;

const parts = {};
for (let r = 0; r < 5; r++) {
  for (let c = 0; c < 5; c++) {
    const x = X0 + c * PITCH;
    const y = Y0 + r * PITCH;
    parts[`r${r}c${c}`] = { d: line(x, y, x, y + 0.1), opacity: STREAM[c][r] ? 1 : DIM, scrolling: { opacity: 1 } };
  }
}

export default registerMorpCon(defineMorpCon({
  name: 'dot-matrix',
  title: 'Dot Matrix',
  category: 'type',
  tier: 'paid',
  tags: ['dot matrix', 'led sign', 'marquee', 'display', 'ticker', 'scrolling text'],
  states: ['idle', 'scrolling'],
  duration: 400,
  parts,
  transitions: { 'idle>scrolling': { duration: 140 }, 'scrolling>idle': { duration: 220 } },
  loops: {
    scrolling: (t) => {
      const off = Math.floor(t / STEP) % STREAM.length;
      const out = {};
      for (let r = 0; r < 5; r++) {
        for (let c = 0; c < 5; c++) {
          out[`r${r}c${c}`] = { opacity: STREAM[(off + c) % STREAM.length][r] ? 1 : DIM };
        }
      }
      return out;
    },
  },
}));
