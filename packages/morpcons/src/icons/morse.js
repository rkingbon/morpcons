/** @mc-source  Morse Code: idle ↔ transmitting — a row of dots and dashes blinks in sequence from left to right. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line } from '../shapes.js';

// [part, ms lit]: a dot is short, a dash is long
const SEQ = [['d1', 420], ['p1', 160], ['p2', 160], ['p3', 160], ['d2', 420], ['p4', 160]];
const GAP = 120;
const REST = 480;
const DIM = 0.25;
const EDGE = 60; // ramp in/out

const starts = [];
let total = 0;
for (const [, len] of SEQ) {
  starts.push(total);
  total += len + GAP;
}
const CYCLE = total + REST;

const dot = (x, y) => ({ d: circle(x, y, 1), fill: 1 });
const dash = (x1, x2, y) => ({ d: line(x1, y, x2, y) });

export default registerMorpCon(defineMorpCon({
  name: 'morse',
  title: 'Morse Code',
  category: 'type',
  tier: 'paid',
  tags: ['morse', 'code', 'dots', 'dashes', 'signal', 'telegraph'],
  states: ['idle', 'transmitting'],
  duration: 420,
  parts: {
    d1: dash(4, 9.5, 8),
    p1: dot(14, 8),
    p2: dot(19, 8),
    p3: dot(5, 16),
    d2: dash(9.5, 15.5, 16),
    p4: dot(20, 16),
  },
  loops: {
    transmitting: (t) => {
      const c = t % CYCLE;
      const out = {};
      SEQ.forEach(([name, len], i) => {
        const a = starts[i];
        const lit = Math.max(0, Math.min(1, (c - a) / EDGE, (a + len - c) / EDGE + 1));
        out[name] = { opacity: DIM + (1 - DIM) * lit };
      });
      return out;
    },
  },
}));
