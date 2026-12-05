/** @mc-source  Dust Storm: calm ↔ blowing — the grains lift off the dune and stretch into three dusty bands sweeping across. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line } from '../shapes.js';

const dot = (x, y, r = 0.75) => circle(x, y, r);
const B = [
  { y: 5.5, x0: 7, x1: 16, dot: [20, 5.5], rest: [7, 16.2] },
  { y: 10, x0: 3, x1: 13, dot: [17, 10], rest: [12, 16.5] },
  { y: 14.5, x0: 6, x1: 15.5, dot: [19.5, 14.5], rest: [17, 15.8] },
];
const parts = { dune: { d: 'M 2.5 20.5 C 6 17.8 9.5 17.8 12.5 19.2 C 15.5 20.6 18.5 19.8 21.5 18.4' } };
B.forEach((b, i) => {
  parts[`band${i}`] = { d: line(b.x0, b.y, b.x0 + 0.5, b.y), draw: 0, opacity: 0, x: -3, blowing: { d: line(b.x0, b.y, b.x1, b.y), draw: 1, opacity: 1, x: 0 } };
  parts[`dot${i}`] = { d: dot(...b.rest), fill: 1, blowing: { d: dot(...b.dot) } };
});

export default registerMorpCon(defineMorpCon({
  name: 'dust-storm',
  title: 'Dust Storm',
  category: 'sky',
  tier: 'paid',
  tags: ['dust', 'sandstorm', 'haboob', 'wind', 'desert'],
  states: ['calm', 'blowing'],
  duration: 650,
  parts,
  transitions: {
    'calm>blowing': Object.fromEntries([0, 1, 2].flatMap((i) => [
      [`dot${i}`, { delay: i * 0.1, span: 0.7, ease: 'out' }],
      [`band${i}`, { delay: 0.2 + i * 0.1, span: 0.6, ease: 'out' }],
    ])),
    'blowing>calm': Object.fromEntries([0, 1, 2].flatMap((i) => [
      [`band${i}`, { delay: i * 0.05, span: 0.45 }],
      [`dot${i}`, { delay: 0.2 + i * 0.08, span: 0.6, ease: 'inOut' }],
    ])),
  },
  loops: {
    blowing: (t) => Object.fromEntries([0, 1, 2].flatMap((i) => {
      const x = 0.8 * Math.sin(t / 450 + i * 1.7);
      return [[`band${i}`, { x }], [`dot${i}`, { x: x * 1.3 }]];
    })),
  },
}));
