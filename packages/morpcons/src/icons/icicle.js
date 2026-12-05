/** @mc-source  Icicle: frozen ↔ dripping — the pointed tips melt shorter and a drop falls from each one. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, poly } from '../shapes.js';

const ice = (x, tip) => poly([x - 2.6, 4], [x, tip], [x + 2.6, 4]);
const I = [{ x: 6, lo: 15, hi: 12 }, { x: 12, lo: 19, hi: 14.5 }, { x: 18, lo: 13, hi: 10.5 }];
const parts = { eave: { d: line(2.5, 4, 21.5, 4) } };
I.forEach(({ x, lo, hi }, i) => {
  parts[`i${i}`] = { d: ice(x, lo), dripping: { d: ice(x, hi) } };
  parts[`d${i}`] = { d: circle(x, lo, 0.3), fill: 1, opacity: 0, dripping: { d: circle(x, hi + 3.4, 0.9), opacity: 1 } };
});
const drops = ['d0', 'd1', 'd2'];

export default registerMorpCon(defineMorpCon({
  name: 'icicle',
  title: 'Icicle',
  category: 'sky',
  tier: 'paid',
  tags: ['icicle', 'ice', 'thaw', 'winter', 'melt'],
  states: ['frozen', 'dripping'],
  duration: 650,
  parts,
  transitions: {
    'frozen>dripping': {
      i0: { span: 0.6 }, i1: { span: 0.6 }, i2: { span: 0.6 },
      d0: { delay: 0.35, span: 0.6, ease: 'in' }, d1: { delay: 0.25, span: 0.7, ease: 'in' }, d2: { delay: 0.45, span: 0.55, ease: 'in' },
    },
    'dripping>frozen': { d0: { span: 0.3 }, d1: { span: 0.3 }, d2: { span: 0.3 }, i0: { delay: 0.2, span: 0.8 }, i1: { delay: 0.2, span: 0.8 }, i2: { delay: 0.2, span: 0.8 } },
  },
  loops: {
    dripping: (t) => Object.fromEntries(drops.map((k, i) => {
      const q = (t / 1100 + i * 0.37) % 1;
      return [k, { y: q * 2.5, opacity: q < 0.15 ? q / 0.15 : q > 0.75 ? (1 - q) / 0.25 : 1 }];
    })),
  },
}));
