/** @mc-source  Campfire: unlit ↔ lit — the smoke wisp lifts away, a flame grows up out of the crossed logs and two sparks float away. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, circle, line } from '../shapes.js';

// Flame: teardrop with a sharp tip; scaled about its base for the unlit ember.
const flamePts = (s) => [
  [12, 15.5 - 11.5 * s, 0], [12 + 2.6 * s, 15.5 - 7.8 * s], [12 + 4 * s, 15.5 - 3.6 * s], [12 + 2.4 * s, 15.5 - 0.4 * s],
  [12, 15.5], [12 - 2.4 * s, 15.5 - 0.4 * s], [12 - 4 * s, 15.5 - 3.6 * s], [12 - 2.6 * s, 15.5 - 7.8 * s],
];
const innerPts = (s) => [
  [12, 15.3 - 5 * s, 0], [12 + 1.6 * s, 15.3 - 2.2 * s], [12, 15.3], [12 - 1.6 * s, 15.3 - 2.2 * s],
];
const sparks = [[7, 6.5], [17, 4.5]];

export default registerMorpCon(defineMorpCon({
  name: 'campfire',
  title: 'Campfire',
  category: 'outdoors',
  tier: 'free',
  tags: ['campfire', 'bonfire', 'camping', 'fire', 'warm'],
  states: ['unlit', 'lit'],
  duration: 600,
  parts: {
    log1: { d: line(4, 21, 20, 17) },
    log2: { d: line(4, 17, 20, 21) },
    smoke: { d: blob([[12, 14.5], [10.6, 12], [13.2, 9.4], [11.8, 6.5]], { closed: false }), lit: { d: blob([[12, 9], [10.6, 6.5], [13.2, 3.9], [11.8, 1]], { closed: false }), draw: 0, opacity: 0 } },
    flame: { d: blob(flamePts(0.25)), origin: [12, 15.5], opacity: 0, lit: { d: blob(flamePts(1)), opacity: 1 } },
    inner: { d: blob(innerPts(0.2)), origin: [12, 15.3], opacity: 0, lit: { d: blob(innerPts(1)), opacity: 1 } },
    ...Object.fromEntries(sparks.map(([x, y], i) => [`s${i}`, {
      d: circle(x, y + 5, 0.6), fill: 1, origin: [x, y], opacity: 0, lit: { d: circle(x, y, 0.8), opacity: 1 },
    }])),
  },
  loops: {
    lit: (t) => {
      const f = Math.sin(t / 130) * 0.5 + Math.sin(t / 77) * 0.5;
      const out = { flame: { scale: 1 + 0.035 * f, rotate: 1.5 * Math.sin(t / 210) }, inner: { scale: 1 - 0.06 * f } };
      sparks.forEach((_, i) => {
        const p = ((t / 1600) + i * 0.5) % 1;
        out[`s${i}`] = { y: 2 - p * 4, x: Math.sin(p * Math.PI * 2 + i) * 0.7, opacity: Math.sin(p * Math.PI) };
      });
      return out;
    },
  },
  transitions: {
    'unlit>lit': {
      smoke: { span: 0.45, ease: 'out' },
      flame: { span: 0.75, ease: 'outBack' },
      inner: { delay: 0.25, span: 0.6, ease: 'outBack' },
      s0: { delay: 0.45, span: 0.55, ease: 'out' },
      s1: { delay: 0.6, span: 0.4, ease: 'out' },
    },
    'lit>unlit': {
      s0: { span: 0.3 }, s1: { span: 0.3 },
      inner: { span: 0.5, ease: 'in' },
      flame: { delay: 0.15, span: 0.6, ease: 'in' },
      smoke: { delay: 0.6, span: 0.4, ease: 'out' },
    },
  },
}));
