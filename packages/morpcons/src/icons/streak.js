/** @mc-source  Streak: broken ↔ active — the last day dot ticks back in and the flame above the row relights. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, circle } from '../shapes.js';

const FLAME = blob([[12, 2.5, 0], [15.5, 7, 1], [16.5, 10.5, 1], [12, 14.5, 1], [7.5, 10.5, 1], [8.5, 7.2, 1], [10.2, 8.2, 0]]);
const EMBER = blob([[12, 11.2, 0], [12.9, 12.3, 1], [13.2, 13.2, 1], [12, 14.4, 1], [10.8, 13.2, 1], [11.1, 12.4, 1], [11.6, 12.7, 0]]);
const dot = (x) => circle(x, 19, 1.6);

export default registerMorpCon(defineMorpCon({
  name: 'streak',
  title: 'Streak',
  category: 'community',
  tier: 'paid',
  tags: ['streak', 'daily', 'habit', 'consecutive', 'keep going', 'fire'],
  states: ['broken', 'active'],
  duration: 640,
  parts: {
    flame: { d: EMBER, opacity: 0.45, active: { d: FLAME, opacity: 1 } },
    d1: { d: dot(6), fill: 1 },
    d2: { d: dot(12), fill: 1 },
    d3: { d: dot(18), fill: 0, origin: [18, 19], active: { fill: 1 } },
  },
  timing: {
    d3: { span: 0.4, ease: 'out' },
    flame: { delay: 0.3, span: 0.7, ease: 'outBack' },
  },
  transitions: {
    'broken>active': { d3: { span: 0.4, ease: 'out', pop: 0.3 }, flame: { delay: 0.3, span: 0.7, ease: 'outBack' } },
    'active>broken': { flame: { delay: 0, span: 0.6, ease: 'inOut' }, d3: { delay: 0.5, span: 0.5 } },
  },
  loops: {
    active: (t) => ({ flame: { rotate: 2.5 * Math.sin(t / 170), scale: 1 + 0.03 * Math.sin(t / 110) } }),
  },
}));
