/** @mc-source  Rain → Rainbow — the rain cloud shrinks to the horizon and its falling streaks bend up into the bands of a rainbow. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, polar } from '../shapes.js';

// Rain cloud across the top. Clockwise from the bottom-left.
const big = [
  [5.6, 14.6, 0.3], [2.6, 12.2], [3.8, 8.8], [6.8, 8, 0.25], [8.6, 4.8], [12.2, 3.4], [15.6, 5],
  [16.8, 7.8, 0.25], [20, 8.8], [21.4, 12], [18.6, 14.6, 0.3],
];
// The same cloud, small, resting on the rainbow's right foot.
const SMALL = { x: 11.6, y: 11.4, s: 0.5 };
const small = big.map(([x, y, ...k]) => [SMALL.x + x * SMALL.s, SMALL.y + y * SMALL.s, ...k]);

// Rainbow: three arcs over a horizon. Each rain streak becomes one arc (7 points each, left foot to right foot).
const C = [11, 17];
const R = [9, 5.9, 2.8];
const N = 7;
const arcPts = (r) => Array.from({ length: N }, (_, i) => polar(C[0], C[1], r, 180 + (i * 180) / (N - 1)));
// Rain streaks: short slanted lines under the cloud, sampled with the same 7 points (top to bottom).
const streak = (x, y) => Array.from({ length: N }, (_, i) => [x - (i / (N - 1)) * 1.4, y + (i / (N - 1)) * 3.6]);
const streaks = [streak(8, 17.6), streak(12.4, 18), streak(16.8, 17.6)];

const bands = Object.fromEntries(R.map((r, i) => [
  `band${i}`,
  { d: blob(streaks[i], { closed: false }), mask: 'shade', rainbow: { d: blob(arcPts(r), { closed: false }) } },
]));

export default registerMorpCon(defineMorpCon({
  name: 'rain-rainbow',
  title: 'Rain to Rainbow',
  category: 'weather',
  tier: 'free',
  tags: ['rain', 'rainbow', 'cloud', 'weather', 'hope', 'clear', 'after the storm', 'forecast', 'pride'],
  states: ['rain', 'rainbow'],
  duration: 720,
  parts: {
    shade: { role: 'mask', d: blob(big), fill: 1, maskWidth: 2.2, opacity: 0, rainbow: { d: blob(small), opacity: 1 } },
    cloud: { d: blob(big), rainbow: { d: blob(small) } },
    ...bands,
  },
  transitions: {
    'rain>rainbow': {
      cloud: { span: 0.55, ease: 'inOut' },
      shade: { span: 0.55, ease: 'inOut' },
      band0: { delay: 0.3, span: 0.6, ease: 'outBack' },
      band1: { delay: 0.35, span: 0.6, ease: 'outBack' },
      band2: { delay: 0.4, span: 0.6, ease: 'outBack' },
    },
    'rainbow>rain': {
      band2: { span: 0.5, ease: 'inOut' },
      band1: { delay: 0.05, span: 0.5, ease: 'inOut' },
      band0: { delay: 0.1, span: 0.5, ease: 'inOut' },
      cloud: { delay: 0.35, span: 0.65, ease: 'spring' },
      shade: { delay: 0.35, span: 0.65, ease: 'spring' },
    },
  },
}));
