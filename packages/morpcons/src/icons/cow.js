/** @mc-source  Cow: idle ↔ mooing — the head lifts, the mouth opens and three sound lines fan out. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, circle, ellipsePts, line } from '../shapes.js';

const oval = (cx, cy, rx, ry, deg) => {
  const a = (deg * Math.PI) / 180, c = Math.cos(a), s = Math.sin(a);
  return blob(ellipsePts(0, 0, rx, ry, 8).map(([x, y]) => [cx + x * c - y * s, cy + x * s + y * c]));
};
const LIFT = { rotate: -7 };
const O = [9, 20];
const head = (extra = {}) => ({ origin: O, mooing: { ...LIFT, ...extra } });

const sound = [
  [[16.6, 13], [18.8, 11.2]],
  [[17.4, 16.2], [20.4, 16.2]],
  [[16.6, 19.4], [18.8, 21.2]],
];

export default registerMorpCon(defineMorpCon({
  name: 'cow',
  title: 'Cow',
  category: 'creatures',
  tier: 'paid',
  tags: ['cow', 'farm', 'dairy', 'cattle', 'animal'],
  states: ['idle', 'mooing'],
  duration: 560,
  parts: {
    face: { d: blob([[4.9, 14.4], [4.8, 9], [5.8, 5], [9, 4.4], [12.2, 5], [13.2, 9], [13.1, 14.4]], { closed: false }), ...head() },
    muzzle: { d: oval(9, 16.4, 5, 3.6, 0), ...head() },
    horns: { d: `${blob([[6.8, 4.8], [6.2, 3], [4.6, 2.4]], { closed: false })} ${blob([[11.2, 4.8], [11.8, 3], [13.4, 2.4]], { closed: false })}`, ...head() },
    ears: { d: `${oval(3.3, 8.6, 1.6, 1, 15)} ${oval(14.7, 8.6, 1.6, 1, -15)}`, ...head() },
    eyes: { d: `${circle(7.3, 9.4, 0.8)} ${circle(10.7, 9.4, 0.8)}`, fill: 1, ...head() },
    nostrils: { d: `${circle(7.2, 15.6, 0.7)} ${circle(10.8, 15.6, 0.7)}`, fill: 1, ...head() },
    mouth: { d: oval(9, 18.2, 1.6, 0.8, 0), origin: O, scale: 0, mooing: { ...LIFT, scale: 1 } },
    ...Object.fromEntries(sound.map(([a, b], i) => [`s${i}`, { d: line(...a, ...b), draw: 0, mooing: { draw: 1 } }])),
  },
  transitions: {
    'idle>mooing': {
      ...Object.fromEntries(['face', 'muzzle', 'horns', 'ears', 'eyes', 'nostrils'].map((k) => [k, { span: 0.55, ease: 'outBack' }])),
      mouth: { delay: 0.2, span: 0.45, ease: 'outBack' },
      s0: { delay: 0.45, span: 0.4, ease: 'out' },
      s1: { delay: 0.52, span: 0.4, ease: 'out' },
      s2: { delay: 0.59, span: 0.4, ease: 'out' },
    },
    'mooing>idle': {
      s0: { span: 0.3 }, s1: { span: 0.3 }, s2: { span: 0.3 },
      mouth: { delay: 0.2, span: 0.4 },
      ...Object.fromEntries(['face', 'muzzle', 'horns', 'ears', 'eyes', 'nostrils'].map((k) => [k, { delay: 0.3, span: 0.7 }])),
    },
  },
}));
