/** @mc-source  Home Battery: empty → charging → full — level bars stack up inside the battery set in the house, then a leaf badge pops on. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, rect } from '../shapes.js';

const LEAF = 'M 16.2 21.2 C 15.6 17.6 17.8 15 21.8 14.8 C 21.8 18.6 19.6 21.4 16.2 21.2 Z';
const lit = { empty: 0, charging: 2, full: 3 };
const states = Object.keys(lit);
const bars = {};
[17.8, 15.5, 13.2].forEach((y, i) => {
  const p = { d: line(10.5, y, 13.5, y), origin: [12, y] };
  for (const s of states) p[s] = i < lit[s] ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 };
  bars[`b${i}`] = p;
});
const badge = { origin: [19, 18], opacity: 0, scale: 0.3, full: { opacity: 1, scale: 1 } };

export default registerMorpCon(defineMorpCon({
  name: 'home-battery',
  title: 'Home Battery',
  category: 'ecology',
  tier: 'paid',
  tags: ['battery', 'storage', 'home', 'powerwall', 'energy'],
  states,
  duration: 560,
  parts: {
    m: { role: 'mask', d: LEAF, fill: 1, maskWidth: 2.4, ...badge },
    house: { d: 'M 3 10.5 L 12 3 L 21 10.5 L 21 21 L 3 21 Z', mask: 'm' },
    cell: { d: rect(8.5, 11, 7, 9, 1.5), mask: 'm' },
    nub: { d: line(11, 8.8, 13, 8.8) },
    ...bars,
    leaf: { d: LEAF, fill: 1, ...badge },
  },
  timing: {
    b0: { span: 0.5, ease: 'outBack' }, b1: { delay: 0.15, span: 0.5, ease: 'outBack' }, b2: { delay: 0.3, span: 0.5, ease: 'outBack' },
    m: { delay: 0.4, span: 0.6, ease: 'outBack' }, leaf: { delay: 0.4, span: 0.6, ease: 'outBack' },
  },
  loops: { charging: (t) => ({ b1: { opacity: 0.55 + 0.45 * Math.cos((t / 900) * Math.PI * 2) } }) },
}));
