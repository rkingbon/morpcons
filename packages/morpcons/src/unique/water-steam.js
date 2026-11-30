/** @mc-source  Water → Boiling → Steam — calm waves turn choppy and bubble, then lift and twist upright into rising wisps of steam. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, circle } from '../shapes.js';

const N = 5;
// A horizontal wave from x0 to x1 around height y (left to right), and a vertical wisp from y0 up to y1 around x (bottom to top).
const wave = (y, amp, x0 = 3, x1 = 21, phase = 1) =>
  Array.from({ length: N }, (_, i) => [x0 + ((x1 - x0) * i) / (N - 1), y + (i % 2 ? -amp : amp) * phase]);
const wisp = (x, amp, y0, y1) =>
  Array.from({ length: N }, (_, i) => [x + (i % 2 ? amp : -amp), y0 + ((y1 - y0) * i) / (N - 1)]);
const open = (pts) => blob(pts, { closed: false });

const lines = [
  { water: wave(7.4, 1.2), boiling: wave(12, 1.5, 3.6, 20.4), steam: wisp(7, 1.2, 18.4, 7.4) },
  { water: wave(12, 1.2), boiling: wave(16, 1.5, 3.6, 20.4), steam: wisp(12, 1.4, 20, 4) },
  { water: wave(16.6, 1.2), boiling: wave(20, 1.5, 3.6, 20.4), steam: wisp(17, 1.2, 18.4, 7.4) },
];

const bubbles = [[6.8, 7, 1.2], [12, 4.6, 1.4], [17.2, 6.8, 1]];

export default registerMorpCon(defineMorpCon({
  name: 'water-steam',
  title: 'Water to Steam',
  category: 'weather',
  tier: 'paid',
  tags: ['water', 'steam', 'boil', 'boiling', 'vapor', 'heat', 'hot', 'evaporate', 'temperature', 'cooking'],
  states: ['water', 'boiling', 'steam'],
  duration: 700,
  parts: {
    ...Object.fromEntries(lines.map((l, i) => [`line${i}`, { d: open(l.water), boiling: { d: open(l.boiling) }, steam: { d: open(l.steam) } }])),
    ...Object.fromEntries(bubbles.map(([x, y, r], i) => [
      `bubble${i}`,
      { d: circle(x, y + 5, r), scale: 0, origin: [x, y + 5], boiling: { d: circle(x, y, r), scale: 1 }, steam: { d: circle(x, y - 3, r), scale: 0, opacity: 0 } },
    ])),
  },
  transitions: {
    'water>boiling': {
      line0: { span: 0.7, ease: 'outBack' },
      line1: { delay: 0.05, span: 0.7, ease: 'spring' },
      line2: { delay: 0.1, span: 0.7, ease: 'outBack' },
      bubble0: { delay: 0.45, span: 0.45, ease: 'outBack' },
      bubble1: { delay: 0.55, span: 0.45, ease: 'outBack' },
      bubble2: { delay: 0.5, span: 0.45, ease: 'outBack' },
    },
    'boiling>steam': {
      bubble0: { span: 0.35, ease: 'out' },
      bubble1: { span: 0.35, ease: 'out' },
      bubble2: { span: 0.35, ease: 'out' },
      line0: { delay: 0.1, span: 0.8, ease: 'inOut' },
      line1: { delay: 0.15, span: 0.8, ease: 'inOut' },
      line2: { delay: 0.2, span: 0.8, ease: 'inOut' },
    },
    'steam>water': {
      line0: { span: 0.85, ease: 'inOut' },
      line1: { delay: 0.05, span: 0.85, ease: 'inOut' },
      line2: { delay: 0.1, span: 0.85, ease: 'inOut' },
    },
    'water>steam': {
      line0: { span: 0.85, ease: 'inOut' },
      line1: { delay: 0.05, span: 0.85, ease: 'inOut' },
      line2: { delay: 0.1, span: 0.85, ease: 'inOut' },
    },
    'steam>boiling': {
      line0: { span: 0.7, ease: 'inOut' },
      line1: { delay: 0.05, span: 0.7, ease: 'inOut' },
      line2: { delay: 0.1, span: 0.7, ease: 'inOut' },
      bubble0: { delay: 0.55, span: 0.45, ease: 'outBack' },
      bubble1: { delay: 0.6, span: 0.4, ease: 'outBack' },
      bubble2: { delay: 0.5, span: 0.45, ease: 'outBack' },
    },
    'boiling>water': {
      bubble0: { span: 0.3 },
      bubble1: { span: 0.3 },
      bubble2: { span: 0.3 },
      line0: { delay: 0.15, span: 0.8, ease: 'inOut' },
      line1: { delay: 0.15, span: 0.8, ease: 'inOut' },
      line2: { delay: 0.15, span: 0.8, ease: 'inOut' },
    },
  },
  loops: {
    // bubbles bob as they simmer
    boiling: (t) => Object.fromEntries(bubbles.map((_, i) => [`bubble${i}`, { y: Math.sin(t / 260 + i * 2.1) * 0.6 }])),
    // wisps sway gently as they rise
    steam: (t) => Object.fromEntries(lines.map((_, i) => [`line${i}`, { x: Math.sin(t / 520 + i * 1.7) * 0.5, y: -Math.abs(Math.sin(t / 900 + i)) * 0.5 }])),
  },
}));
