/** @mc-source  Breeze → Tornado — the wind's curls unwind and stack into a twisting funnel that touches down. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob } from '../shapes.js';

const open = (pts) => blob(pts, { closed: false });
// A gently bowed tier of the funnel, 6 points from x0 to x1 at height y.
const tier = (x0, x1, y, bow = 0.5) =>
  Array.from({ length: 6 }, (_, i) => {
    const u = i / 5;
    return [x0 + (x1 - x0) * u, y + Math.sin(u * Math.PI) * bow];
  });

// Breeze: three gusts that end in curls (left to right, 6 points each).
const gusts = [
  [[3, 8], [6.6, 8], [10.2, 8], [12.6, 6.6], [11.8, 4.2], [9.6, 4.6, 0.6]],
  [[3, 12], [8.6, 12], [15.6, 12], [19.8, 10.4], [18.6, 7.2], [16, 8, 0.6]],
  [[3, 16], [7.2, 16], [12, 16], [14.8, 17.4], [14, 20], [11.6, 19.4, 0.6]],
];
// Tornado: five tiers narrowing toward the ground, leaning slightly.
const tiers = [tier(3, 21, 4), tier(4.6, 17.8, 8), tier(7.4, 15.4, 12), tier(9.4, 14.6, 16, 0.3), tier(11, 13.4, 20, 0.1)];
const seed = (pts) => {
  // collapsed version of a tier (all points at its middle) so it can draw in from the center
  const [x, y] = pts[Math.floor(pts.length / 2)];
  return pts.map(() => [x, y]);
};

export default registerMorpCon(defineMorpCon({
  name: 'wind-tornado',
  title: 'Wind to Tornado',
  category: 'weather',
  tier: 'paid',
  tags: ['wind', 'tornado', 'breeze', 'storm', 'twister', 'cyclone', 'weather', 'gust', 'chaos', 'alert'],
  states: ['breeze', 'tornado'],
  duration: 740,
  parts: {
    g0: { d: open(gusts[0]), tornado: { d: open(tiers[0]) } },
    g1: { d: open(gusts[1]), tornado: { d: open(tiers[1]) } },
    g2: { d: open(gusts[2]), tornado: { d: open(tiers[2]) } },
    t3: { d: open(seed(tiers[3])), opacity: 0, tornado: { d: open(tiers[3]), opacity: 1 } },
    t4: { d: open(seed(tiers[4])), opacity: 0, tornado: { d: open(tiers[4]), opacity: 1 } },
  },
  transitions: {
    'breeze>tornado': {
      g0: { span: 0.65, ease: 'inOut' },
      g1: { delay: 0.06, span: 0.65, ease: 'inOut' },
      g2: { delay: 0.12, span: 0.65, ease: 'inOut' },
      t3: { delay: 0.45, span: 0.45, ease: 'outBack' },
      t4: { delay: 0.55, span: 0.45, ease: 'outBack' },
    },
    'tornado>breeze': {
      t4: { span: 0.3, ease: 'in' },
      t3: { delay: 0.05, span: 0.3, ease: 'in' },
      g2: { delay: 0.2, span: 0.7, ease: 'inOut' },
      g1: { delay: 0.25, span: 0.7, ease: 'inOut' },
      g0: { delay: 0.3, span: 0.7, ease: 'inOut' },
    },
  },
  loops: {
    // gusts drift lightly
    breeze: (t) => ({ g0: { x: Math.sin(t / 700) * 0.5 }, g1: { x: Math.sin(t / 700 + 1.2) * 0.6 }, g2: { x: Math.sin(t / 700 + 2.4) * 0.5 } }),
    // the funnel twists: each tier sways a little behind the one above
    tornado: (t) => Object.fromEntries(['g0', 'g1', 'g2', 't3', 't4'].map((k, i) => [k, { x: Math.sin(t / 380 - i * 0.7) * (0.3 + i * 0.15) }])),
  },
}));
