/** @mc-source  Flame idle → burning — an inner flame ignites and the fire flickers. */
import { defineMorpCon, registerMorpCon } from '../core.js';

const outer =
  'M 12 2.5 C 13 6 18.5 8.5 18.5 14.5 C 18.5 18.5 15.5 21.5 12 21.5 C 8.5 21.5 5.5 18.5 5.5 14.5 C 5.5 11.5 7 9.5 8.5 8 C 8.5 10 9.5 11.5 10.5 12 C 10.5 8.5 11 5 12 2.5 Z';
const inner =
  'M 12 12 C 13.2 13.5 14.5 14.6 14.5 16.1 C 14.5 17.5 13.4 18.4 12 18.4 C 10.6 18.4 9.5 17.5 9.5 16.1 C 9.5 14.6 10.8 13.5 12 12 Z';

export default registerMorpCon(defineMorpCon({
  name: 'flame',
  title: 'Flame',
  category: 'social',
  tier: 'paid',
  tags: ['flame', 'fire', 'hot', 'trending', 'streak', 'burning', 'lit', 'popular'],
  states: ['idle', 'burning'],
  duration: 520,
  parts: {
    outer: { d: outer, origin: [12, 21.5] },
    inner: { d: inner, origin: [12, 18.4], fill: 1, scale: 0, opacity: 0, burning: { scale: 1, opacity: 1 } },
  },
  loops: {
    burning: (t) => ({
      outer: { scale: 1 + 0.035 * Math.sin(t / 110), rotate: 2.5 * Math.sin(t / 170) },
      inner: { scale: 1 + 0.14 * Math.sin(t / 90 + 1.3), rotate: -4 * Math.sin(t / 140) },
    }),
  },
  transitions: {
    'idle>burning': { outer: { pop: 0.1, ease: 'out' }, inner: { delay: 0.2, span: 0.8, ease: 'outBack' } },
    'burning>idle': { inner: { span: 0.6, ease: 'in' } },
  },
}));
