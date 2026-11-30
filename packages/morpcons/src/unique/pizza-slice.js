/** @mc-source  Pizza: whole → sliced — a slice lifts out of the pie and the pie closes up into a notched round. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, circle, line, polar } from '../shapes.js';

const C = [10.8, 13.2];
const R = 7.8;
const A0 = -75; // the slice spans A0..A1 (upper right)
const A1 = -15;
const rim = (a, k) => (k == null ? polar(...C, R, a) : [...polar(...C, R, a), k]);

// Pie: 16 points round the rim. When sliced, three of them fold into the notch: corner, center, corner.
const angles = Array.from({ length: 16 }, (_, i) => -90 + i * 22.5);
const whole = angles.map((a) => rim(a));
const sliced = angles.map((a, i) => (i === 1 ? rim(A0, 0) : i === 2 ? [...C, 0] : i === 3 ? rim(A1, 0) : rim(a)));
// Slice: tip at the center, crust along the rim.
const slice = [[...C, 0], rim(A0, 0), rim(-60), rim(-45), rim(-30), rim(A1, 0)];
const lift = { x: 2.8, y: -2.6, rotate: 8 };

export default registerMorpCon(defineMorpCon({
  name: 'pizza-slice',
  title: 'Pizza Slice',
  category: 'lifestyle',
  tier: 'paid',
  tags: ['pizza', 'slice', 'food', 'share', 'portion', 'split', 'italian', 'lunch', 'delivery'],
  states: ['whole', 'sliced'],
  duration: 640,
  parts: {
    pie: { d: blob(whole), sliced: { d: blob(sliced) } },
    slice: { d: blob(slice), origin: [14, 9.6], sliced: lift },
    pep: { d: circle(...polar(...C, 4.6, -45), 0.85), fill: 1, origin: [14, 9.6], sliced: lift },
    cut1: { d: line(...C, ...polar(...C, R, 60)) },
    cut2: { d: line(...C, ...polar(...C, R, 165)) },
    pep1: { d: circle(...polar(...C, 4.6, 18), 0.85), fill: 1 },
    pep2: { d: circle(...polar(...C, 4.6, 112), 0.85), fill: 1 },
    pep3: { d: circle(...polar(...C, 4.6, 225), 0.85), fill: 1 },
  },
  transitions: {
    'whole>sliced': {
      slice: { span: 0.7, ease: 'outBack', hop: 1.2 },
      pep: { span: 0.7, ease: 'outBack', hop: 1.2 },
      pie: { delay: 0.25, span: 0.75, ease: 'inOut' },
    },
    'sliced>whole': {
      pie: { span: 0.6, ease: 'inOut' },
      slice: { delay: 0.3, span: 0.7, ease: 'inOut' },
      pep: { delay: 0.3, span: 0.7, ease: 'inOut' },
    },
  },
}));
