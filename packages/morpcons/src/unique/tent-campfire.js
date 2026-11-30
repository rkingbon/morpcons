/** @mc-source  Tent → Campfire — the tent's door poles drop into crossed logs and the canvas flares up into a flame. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { align, blob, line, resample } from '../shapes.js';

// Flame: sharp tip, round belly, sitting above the logs. 12 points, clockwise from the tip.
const flame = [
  [12, 2.6, 0], [13.7, 5], [15.7, 7.6], [17, 10.6], [17, 13.2], [15.4, 15.4],
  [12, 16.3], [8.6, 15.4], [7, 13.2], [7, 10.6], [8.4, 8], [10.3, 5.2],
];
// Tent: an A-frame triangle with the same 12 points, lined up with the flame.
const tent = align(resample([[12, 3.5, 0], [21, 20, 0], [3, 20, 0]], 12), flame);

export default registerMorpCon(defineMorpCon({
  name: 'tent-campfire',
  title: 'Tent to Campfire',
  category: 'travel',
  tier: 'paid',
  tags: ['tent', 'camping', 'campfire', 'fire', 'flame', 'outdoors', 'adventure', 'night', 'trip'],
  states: ['tent', 'campfire'],
  duration: 680,
  parts: {
    body: { d: blob(tent), origin: [12, 16], campfire: { d: blob(flame) } },
    logA: { d: line(12, 11, 8.6, 20), campfire: { d: line(4.5, 21, 19.5, 17.5) } },
    logB: { d: line(12, 11, 15.4, 20), campfire: { d: line(4.5, 17.5, 19.5, 21) } },
    core: {
      d: blob([[12, 9.4, 0], [14, 12.4], [12, 14.4], [10, 12.4]]),
      origin: [12, 14], scale: 0, opacity: 0, campfire: { scale: 1, opacity: 1 },
    },
  },
  transitions: {
    'tent>campfire': {
      logA: { span: 0.55, ease: 'inOut' },
      logB: { delay: 0.05, span: 0.55, ease: 'inOut' },
      body: { delay: 0.2, span: 0.8, ease: 'spring' },
      core: { delay: 0.6, span: 0.4, ease: 'outBack' },
    },
    'campfire>tent': {
      core: { span: 0.25 },
      body: { delay: 0.1, span: 0.7, ease: 'inOut' },
      logA: { delay: 0.35, span: 0.6, ease: 'inOut' },
      logB: { delay: 0.4, span: 0.6, ease: 'inOut' },
    },
  },
  loops: {
    campfire: (t) => ({
      body: { scale: 1 + Math.sin(t / 180) * 0.025, rotate: Math.sin(t / 260) * 1.5 },
      core: { scale: 1 + Math.sin(t / 140 + 1) * 0.08 },
    }),
  },
}));
