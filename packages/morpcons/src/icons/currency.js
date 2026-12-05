/** @mc-source  Currency: dollar → euro → pound → yen — the old sign wipes out while the coin tips, and the next sign draws in. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle } from '../shapes.js';

const glyphs = {
  dollar: {
    s: 'M 15 9.2 C 14.5 8.2 13.4 7.6 12 7.6 C 10.3 7.6 9.1 8.5 9.1 9.9 C 9.1 12.7 14.9 11.3 14.9 14.1 C 14.9 15.5 13.7 16.4 12 16.4 C 10.6 16.4 9.5 15.8 9 14.8',
    bar: 'M 12 5.8 L 12 18.2',
  },
  euro: {
    c: 'M 16 8.6 C 15.1 7.6 13.9 7 12.6 7 C 9.8 7 7.8 9.2 7.8 12 C 7.8 14.8 9.8 17 12.6 17 C 13.9 17 15.1 16.4 16 15.4',
    bars: 'M 6.5 10.6 L 12.5 10.6 M 6.5 13.4 L 12.5 13.4',
  },
  pound: {
    hook: 'M 15.2 8.6 C 14.8 7.6 13.9 7 12.7 7 C 11.2 7 10.2 8 10.2 9.6 L 10.2 15.2 C 10.2 16 9.7 16.8 8.6 17 L 15.6 17',
    bar: 'M 8.4 12.2 L 13.2 12.2',
  },
  yen: {
    y: 'M 8.4 6.8 L 12 11.8 L 15.6 6.8 M 12 11.8 L 12 17.4',
    bars: 'M 9 12.6 L 15 12.6 M 9 15.2 L 15 15.2',
  },
};
const states = Object.keys(glyphs);
const parts = { rim: { d: circle(12, 12, 9) } };
for (const s of states) {
  for (const [k, d] of Object.entries(glyphs[s])) parts[`${s}_${k}`] = { d, draw: 0, [s]: { draw: 1 } };
}
// Each step: the old sign undraws, the coin tips, the new sign draws in.
const transitions = {};
states.forEach((from, i) => {
  const to = states[(i + 1) % states.length];
  const t = { rim: { delay: 0.2, span: 0.5, pop: -0.08 } };
  for (const k of Object.keys(glyphs[from])) t[`${from}_${k}`] = { span: 0.35, ease: 'in' };
  Object.keys(glyphs[to]).forEach((k, j) => { t[`${to}_${k}`] = { delay: 0.3 + j * 0.12, span: 0.58, ease: 'out' }; });
  transitions[`${from}>${to}`] = t;
});

export default registerMorpCon(defineMorpCon({
  name: 'currency',
  title: 'Currency',
  category: 'money',
  tier: 'free',
  tags: ['currency', 'dollar', 'euro', 'pound', 'yen', 'money'],
  states,
  duration: 600,
  parts,
  transitions,
}));
