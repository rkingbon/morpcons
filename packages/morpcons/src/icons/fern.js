/** @mc-source  Fern: curled ↔ unfurled — the fiddlehead spiral unrolls into an arched frond and leaflet pairs open along the stem. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, line } from '../shapes.js';

const curled = [[12, 21.5], [12, 18], [12, 14.5], [12, 11.5], [14.3, 9.5], [15, 6.3], [12.8, 4.2], [10.2, 5.6], [10.6, 8.2], [12.6, 8]];
const open = [[12, 21.5], [12, 18], [12, 14.5], [12.4, 11], [13.6, 7.5], [15.2, 5.3], [17.2, 4], [19, 3.6], [20.5, 4.2], [21, 5.6]];
// Leaflet pairs: stem point (x, y) when unfurled, half-length unfurled, and [x, y, L] when curled.
const pairs = [
  { y: 18, x: 12, L: 4.6, c: [12, 18, 3.2] },
  { y: 14.5, x: 12, L: 4.3, c: [12, 14.5, 2.8] },
  { y: 11, x: 12.4, L: 3.8, c: [12, 11.5, 1] },
  { y: 7.5, x: 13.6, L: 3, c: [12, 11.5, 1] },
];
const lf = (x, y, L, s) => line(x, y, x + s * L, y - L * 0.8);
const leaflets = pairs.flatMap((p, i) => [-1, 1].map((s) => ({ ...p, s, i })));

export default registerMorpCon(defineMorpCon({
  name: 'fern',
  title: 'Fern',
  category: 'outdoors',
  tier: 'paid',
  tags: ['fern', 'plant', 'forest', 'frond', 'green'],
  states: ['curled', 'unfurled'],
  duration: 700,
  parts: {
    rachis: { d: blob(curled, { closed: false }), unfurled: { d: blob(open, { closed: false }) } },
    ...Object.fromEntries(leaflets.map(({ s, x, y, L, c, i }, k) => [`f${k}`, {
      d: lf(c[0], c[1], c[2], s), draw: i < 2 ? 1 : 0,
      unfurled: { d: lf(x, y, L, s), draw: 1 },
    }])),
  },
  transitions: {
    'curled>unfurled': {
      rachis: { span: 0.75, ease: 'outBack' },
      f0: { span: 0.6, ease: 'out' }, f1: { span: 0.6, ease: 'out' },
      f2: { delay: 0.1, span: 0.6, ease: 'out' }, f3: { delay: 0.1, span: 0.6, ease: 'out' },
      f4: { delay: 0.4, span: 0.4, ease: 'out' }, f5: { delay: 0.4, span: 0.4, ease: 'out' },
      f6: { delay: 0.55, span: 0.4, ease: 'out' }, f7: { delay: 0.55, span: 0.4, ease: 'out' },
    },
    'unfurled>curled': {
      f6: { span: 0.3, ease: 'in' }, f7: { span: 0.3, ease: 'in' },
      f4: { delay: 0.1, span: 0.3, ease: 'in' }, f5: { delay: 0.1, span: 0.3, ease: 'in' },
      f0: { delay: 0.2, span: 0.5 }, f1: { delay: 0.2, span: 0.5 }, f2: { delay: 0.2, span: 0.5 }, f3: { delay: 0.2, span: 0.5 },
      rachis: { delay: 0.25, span: 0.75, ease: 'inOut' },
    },
  },
}));
