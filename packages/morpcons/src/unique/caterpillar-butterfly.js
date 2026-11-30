/** @mc-source  Caterpillar → Cocoon → Butterfly — the segmented body wraps into a hanging cocoon, then splits open into wings. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { align, blob, circle, ellipsePts, line, resample } from '../shapes.js';

const N = 26;

// Butterfly: four wings in one outline, symmetric around x = 12. Right half top → bottom, then mirrored.
const wingR = [
  [13.2, 7.8, 0.4], [15.4, 5], [18.4, 3.8], [20.6, 4.8], [20.7, 7.8], [19.2, 10.4], [16, 11.8, 0.3],
  [18.4, 13.4], [19.2, 16.4], [17.6, 19], [15, 19.2], [13.2, 17, 0.4],
];
const mirror = (pts) => pts.slice().reverse().map(([x, y, k]) => (k == null ? [24 - x, y] : [24 - x, y, k]));
const wings = [[12, 7], ...wingR, [12, 18], ...mirror(wingR)];

// Cocoon: a spindle hanging from a twig.
const cocoon = align(
  ellipsePts(12, 13.2, 3.9, 6.6, N).map(([x, y], i) => (i === 0 || i === N / 2 ? [x, y, 0.4] : [x, y])),
  wings,
);

// Caterpillar: three round segments and a raised head on the right.
const caterpillar = align(
  resample([
    [2.8, 16], [5.2, 13.2], [6.9, 14.2, 0.2], [8.6, 13.2], [10.3, 14.2, 0.2], [12, 13.2], [13.8, 13.6, 0.2],
    [14.4, 10.6], [16.6, 8.8], [19.4, 9], [20.9, 11.4], [20.4, 14.2], [18.2, 16],
    [15, 17.2, 0.2], [12, 18.4], [10.3, 17.6, 0.2], [8.6, 18.4], [6.9, 17.6, 0.2], [5.2, 18.4],
  ], N),
  wings,
);

export default registerMorpCon(defineMorpCon({
  name: 'caterpillar-butterfly',
  title: 'Caterpillar to Butterfly',
  category: 'nature',
  tier: 'paid',
  tags: ['caterpillar', 'butterfly', 'cocoon', 'metamorphosis', 'transform', 'change', 'growth', 'insect', 'nature'],
  states: ['caterpillar', 'cocoon', 'butterfly'],
  duration: 720,
  parts: {
    body: { d: blob(caterpillar), origin: [12, 2.6], cocoon: { d: blob(cocoon) }, butterfly: { d: blob(wings) } },
    eye: { d: circle(18.2, 11.8, 0.9), fill: 1, origin: [18.2, 11.8], cocoon: { scale: 0 }, butterfly: { scale: 0 } },
    antL: { d: line(15.6, 9.4, 14.6, 6.4), cocoon: { d: line(12, 7, 12, 7), opacity: 0 }, butterfly: { d: line(11.4, 6.8, 9.8, 3.4) } },
    antR: { d: line(18.6, 9, 19.6, 6.2), cocoon: { d: line(12, 7, 12, 7), opacity: 0 }, butterfly: { d: line(12.6, 6.8, 14.2, 3.4) } },
    spine: { d: line(12, 15, 12, 15), draw: 0, butterfly: { d: line(12, 9.6, 12, 15.4), draw: 1 } },
    thread: { d: line(12, 2.6, 12, 2.6) + ' ' + line(12, 2.6, 12, 2.6), draw: 0, opacity: 0, cocoon: { d: line(7.5, 2.6, 16.5, 2.6) + ' ' + line(12, 2.6, 12, 6.4), draw: 1, opacity: 1 } },
    bands: {
      d: blob([[9.3, 10.6], [12, 11.8], [14.7, 10.6]], { closed: false }) + ' ' + blob([[9, 14.4], [12, 15.6], [15, 14.4]], { closed: false }),
      draw: 0,
      opacity: 0,
      origin: [12, 2.6],
      cocoon: { draw: 1, opacity: 1 },
    },
  },
  transitions: {
    'caterpillar>cocoon': {
      eye: { span: 0.25 },
      antL: { span: 0.3 },
      antR: { span: 0.3 },
      body: { delay: 0.1, span: 0.7, ease: 'inOut' },
      thread: { delay: 0.5, span: 0.4, ease: 'out' },
      bands: { delay: 0.6, span: 0.4 },
    },
    'cocoon>butterfly': {
      bands: { span: 0.25 },
      thread: { span: 0.3 },
      body: { delay: 0.15, span: 0.75, ease: 'outBack' },
      spine: { delay: 0.5, span: 0.4, ease: 'out' },
      antL: { delay: 0.55, span: 0.45, ease: 'outBack' },
      antR: { delay: 0.55, span: 0.45, ease: 'outBack' },
    },
    'caterpillar>butterfly': {
      eye: { span: 0.25 },
      body: { delay: 0.1, span: 0.8, ease: 'outBack' },
      antL: { delay: 0.2, span: 0.7 },
      antR: { delay: 0.2, span: 0.7 },
      spine: { delay: 0.55, span: 0.4, ease: 'out' },
    },
    'butterfly>cocoon': {
      spine: { span: 0.25 },
      antL: { span: 0.3 },
      antR: { span: 0.3 },
      body: { delay: 0.1, span: 0.7, ease: 'inOut' },
      thread: { delay: 0.5, span: 0.4, ease: 'out' },
      bands: { delay: 0.6, span: 0.4 },
    },
    'cocoon>caterpillar': {
      bands: { span: 0.25 },
      thread: { span: 0.3 },
      body: { delay: 0.15, span: 0.7, ease: 'inOut' },
      antL: { delay: 0.6, span: 0.4 },
      antR: { delay: 0.6, span: 0.4 },
      eye: { delay: 0.65, span: 0.35, ease: 'outBack' },
    },
    'butterfly>caterpillar': {
      spine: { span: 0.25 },
      body: { delay: 0.1, span: 0.8, ease: 'inOut' },
      antL: { delay: 0.1, span: 0.8 },
      antR: { delay: 0.1, span: 0.8 },
      eye: { delay: 0.65, span: 0.35, ease: 'outBack' },
    },
  },
  loops: {
    cocoon: (t) => ({ body: { rotate: Math.sin(t / 650) * 3 }, bands: { rotate: Math.sin(t / 650) * 3 } }),
  },
}));
