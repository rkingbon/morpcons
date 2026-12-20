/** @mc-source  Cloud → Raining — the cloud swells, rises and grows heavy, then rain streaks fall from its flat base. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, line } from '../shapes.js';

// Fluffy cloud, centered. Clockwise from the bottom-left.
const cloud = [
  [7, 17.5, 0.4], [3.6, 14.9], [4.6, 11.5], [7.6, 10.5, 0.25], [9.2, 7.7], [12.4, 6.5], [15.4, 7.9],
  [16.4, 10.5, 0.25], [19.3, 11.7], [20.4, 14.9], [17.6, 17.5, 0.4],
];
// Rain cloud: higher, wider, lower-slung bumps and a long flat belly.
const heavy = [
  [5.6, 14.6, 0.3], [2.6, 12.2], [3.8, 8.8], [6.8, 8, 0.25], [8.6, 4.8], [12.2, 3.4], [15.6, 5],
  [16.8, 7.8, 0.25], [20, 8.8], [21.4, 12], [18.6, 14.6, 0.3],
];

const drops = [[8, 16.8], [12.4, 17.2], [16.8, 16.8]];
const rain = Object.fromEntries(drops.map(([x, y], i) => [
  `rain${i}`,
  { d: line(x, y + 1, x - 1, y + 1), draw: 0, opacity: 0, raining: { d: line(x, y + 0.8, x - 1.4, y + 4.4), draw: 1, opacity: 1 } },
]));

export default registerMorpCon(defineMorpCon({
  name: 'cloud-rain',
  title: 'Cloud to Rain',
  category: 'weather',
  tier: 'paid',
  tags: ['cloud', 'rain', 'raining', 'weather', 'shower', 'drizzle', 'forecast', 'wet'],
  states: ['cloud', 'raining'],
  duration: 640,
  parts: {
    cloud: { d: blob(cloud), origin: [12, 10], raining: { d: blob(heavy) } },
    ...rain,
  },
  transitions: {
    'cloud>raining': {
      cloud: { span: 0.6, ease: 'outBack', pop: 0.08 },
      rain0: { delay: 0.4, span: 0.45, ease: 'in' },
      rain1: { delay: 0.5, span: 0.45, ease: 'in' },
      rain2: { delay: 0.45, span: 0.45, ease: 'in' },
    },
    'raining>cloud': {
      rain0: { span: 0.3 },
      rain1: { span: 0.3 },
      rain2: { span: 0.3 },
      cloud: { delay: 0.2, span: 0.8, ease: 'inOut' },
    },
  },
  loops: {
    // streaks slide down a touch and fade, staggered, like falling rain
    raining: (t) => Object.fromEntries(drops.map((_, i) => {
      const p = ((t / 900) + i * 0.37) % 1;
      return [`rain${i}`, { y: p * 1.2 - 0.4, x: -p * 0.4, opacity: 1 - 0.5 * Math.max(0, p - 0.6) / 0.4 }];
    })),
  },
}));
