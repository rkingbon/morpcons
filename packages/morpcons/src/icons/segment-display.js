/** @mc-source  Digital Digit: idle ↔ counting — a seven-segment digit lights its segments in turn to change number. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line } from '../shapes.js';

// segment geometry (a top, b upper right, c lower right, d bottom, e lower left, f upper left, g middle)
const SEG = {
  a: line(9, 3.5, 15, 3.5),
  b: line(18, 6.5, 18, 10),
  c: line(18, 14, 18, 17.5),
  d: line(9, 20.5, 15, 20.5),
  e: line(6, 14, 6, 17.5),
  f: line(6, 6.5, 6, 10),
  g: line(9, 12, 15, 12),
};
const DIGITS = { 0: 'abcdef', 1: 'bc', 2: 'abdeg', 3: 'abcdg', 4: 'bcfg', 5: 'acdfg', 6: 'acdefg', 7: 'abc', 8: 'abcdefg', 9: 'abcdfg' };
const CYCLE = [3, 4, 5, 6, 7, 8, 9, 0, 1, 2];
const DIM = 0.2;
const STEP = 700; // ms per digit
const FADE = 220; // ms crossfade at the end of each step

const parts = {};
for (const k of Object.keys(SEG)) {
  parts[k] = { d: SEG[k], opacity: DIGITS[2].includes(k) ? 1 : DIM, counting: { opacity: 1 } };
}

const lit = (digit, seg) => (DIGITS[digit].includes(seg) ? 1 : 0);

export default registerMorpCon(defineMorpCon({
  name: 'segment-display',
  title: 'Digital Digit',
  category: 'type',
  tier: 'paid',
  tags: ['seven segment', 'digital', 'digit', 'led display', 'clock digits', 'counter'],
  states: ['idle', 'counting'],
  duration: 450,
  parts,
  timing: {
    a: { delay: 0, span: 0.7 }, b: { delay: 0.1, span: 0.7 }, c: { delay: 0.2, span: 0.7 },
    d: { delay: 0.3, span: 0.7 }, e: { delay: 0.2, span: 0.7 }, f: { delay: 0.1, span: 0.7 }, g: { delay: 0.15, span: 0.7 },
  },
  loops: {
    counting: (t) => {
      const i = Math.floor(t / STEP) % CYCLE.length;
      const cur = CYCLE[i];
      const next = CYCLE[(i + 1) % CYCLE.length];
      const k = Math.max(0, Math.min(1, ((t % STEP) - (STEP - FADE)) / FADE));
      const out = {};
      for (const s of Object.keys(SEG)) {
        const v = lit(cur, s) * (1 - k) + lit(next, s) * k;
        out[s] = { opacity: DIM + (1 - DIM) * v };
      }
      return out;
    },
  },
}));
