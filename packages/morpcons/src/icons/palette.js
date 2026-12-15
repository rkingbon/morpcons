/** @mc-source  Palette: idle ↔ mixing — the paint dabs swirl into the middle and blend into one turning blob. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, polar } from '../shapes.js';

const outline =
  'M 12 21.5 C 6.75 21.5 2.5 17.25 2.5 12 C 2.5 6.75 6.75 2.5 12 2.5 C 17.25 2.5 21.5 6.4 21.5 11 C 21.5 13.8 19.3 15.5 16.8 15.5 L 15 15.5 C 13.6 15.5 12.9 17 13.7 18.1 L 14 18.5 C 14.9 19.8 14 21.5 12 21.5 Z';

const C = [10.5, 10];
// four dabs on a ring; when mixing they gather into one clover-shaped blob that slowly turns
const ANG = [-150, -80, -10, 150];
const dabs = {};
ANG.forEach((a, i) => {
  const [x0, y0] = polar(C[0], C[1], 5.2, a);
  const [x1, y1] = polar(C[0], C[1], 1.3, -135 + i * 90);
  dabs[`dab${i}`] = { d: circle(x0, y0, 1.1), fill: 1, origin: C, mixing: { d: circle(x1, y1, 1.5), fill: 1 } };
});

export default registerMorpCon(defineMorpCon({
  name: 'palette',
  title: 'Palette',
  category: 'creative',
  tier: 'free',
  tags: ['palette', 'paint', 'color', 'artist'],
  states: ['idle', 'mixing'],
  duration: 600,
  parts: {
    board: { d: outline },
    ...dabs,
  },
  loops: {
    mixing: (t) => {
      const r = (t / 30) % 360;
      return Object.fromEntries(Object.keys(dabs).map((k) => [k, { rotate: r }]));
    },
  },
  transitions: {
    'idle>mixing': {
      ...Object.fromEntries(Object.keys(dabs).map((k, i) => [k, { delay: i * 0.06, span: 0.8, ease: 'inOut', pop: 0.25 }])),
    },
    'mixing>idle': {
      ...Object.fromEntries(Object.keys(dabs).map((k, i) => [k, { delay: 0.2 + i * 0.05, span: 0.65, ease: 'outBack' }])),
    },
  },
}));
