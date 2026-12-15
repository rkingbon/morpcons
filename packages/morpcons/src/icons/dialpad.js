/** @mc-source  Dial Pad: hidden ↔ shown — the keypad rises row by row and the * and # keys pop up into the bottom row. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle } from '../shapes.js';

const xs = [6.5, 12, 17.5];
const ys = [4, 9, 14, 19];
const parts = {};
const timing = {};
ys.forEach((y, r) => {
  xs.forEach((x, c) => {
    const key = `k${r}${c}`;
    const extra = r === 3 && c !== 1; // * and #, only on the full pad
    parts[key] = extra
      ? { d: circle(x, y, 0.85), fill: 1, origin: [x, y], opacity: 0, scale: 0, y: 3, shown: { opacity: 1, scale: 1, y: 0 } }
      : { d: circle(x, y + 1.5, 0.85), fill: 1, origin: [x, y], shown: { d: circle(x, y, 0.85) } };
    timing[key] = { delay: (3 - r) * 0.1 + (extra ? 0.15 : 0), span: 0.55, ease: 'outBack' };
  });
});

export default registerMorpCon(defineMorpCon({
  name: 'dialpad',
  title: 'Dial Pad',
  category: 'messaging',
  tier: 'free',
  tags: ['dialpad', 'keypad', 'dial', 'phone', 'numbers', 'call'],
  states: ['hidden', 'shown'],
  duration: 560,
  parts,
  transitions: {
    'hidden>shown': timing,
    'shown>hidden': Object.fromEntries(Object.keys(parts).map((k) => [k, { delay: Number(k[1]) * 0.08, span: 0.6, ease: 'inOut' }])),
  },
}));
