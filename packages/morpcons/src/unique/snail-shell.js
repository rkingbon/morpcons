/** @mc-source  Snail out → hidden — the eye stalks pull in, the body slides back into the shell and the shell settles down. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { align, blob, circle, ellipsePts, line, polar } from '../shapes.js';

const SX = 9.6, SY = 10.2; // shell center

// Body: a long foot under the shell with the head raised on the right. 13 points from the tail tip.
const body = [
  [2.4, 20.6, 0.2], [4.4, 17.8], [7, 16.6], [12, 16.6], [16.2, 16.4], [17.4, 13.6], [18, 10.8], [19.8, 9.8],
  [21.4, 11.6], [21.3, 16.4], [20.4, 20.2, 0.4], [16, 20.8], [10, 20.8], [6, 20.8],
];
// Hidden: the body flattens away under the shell, leaving just the ground line.
const tucked = align(ellipsePts(11, 20.8, 6.5, 0.05, 14), body);

const spiral = blob(
  Array.from({ length: 7 }, (_, i) => polar(SX, SY, 0.9 + 5.5 * Math.pow(i / 6, 1.3), i * 75)),
  { closed: false },
);

export default registerMorpCon(defineMorpCon({
  name: 'snail-shell',
  title: 'Snail to Shell',
  category: 'nature',
  tier: 'paid',
  tags: ['snail', 'shell', 'hide', 'shy', 'slow', 'retreat', 'privacy', 'away', 'nature'],
  states: ['out', 'hidden'],
  duration: 640,
  parts: {
    body: { d: blob(body), hidden: { d: blob(tucked) } },
    stalkL: { d: line(18.8, 10.2, 16.9, 5.6), hidden: { d: line(18.8, 10.2, 18.6, 9.6), opacity: 0 } },
    stalkR: { d: line(20.6, 10.2, 21.1, 5.8), hidden: { d: line(20.6, 10.2, 20.7, 9.6), opacity: 0 } },
    eyeL: { d: circle(16.8, 5.2, 0.9), fill: 1, origin: [16.8, 5.2], hidden: { d: circle(18.6, 9.6, 0.9), scale: 0 } },
    eyeR: { d: circle(21.1, 5.4, 0.9), fill: 1, origin: [21.1, 5.4], hidden: { d: circle(20.7, 9.6, 0.9), scale: 0 } },
    shell: { d: circle(SX, SY, 6.4), origin: [SX, 16.6], hidden: { x: 1.4, y: 2, rotate: -10 } },
    spiral: { d: spiral, origin: [SX, 16.6], hidden: { x: 1.4, y: 2, rotate: -10 } },
  },
  transitions: {
    'out>hidden': {
      eyeL: { span: 0.3, ease: 'in' },
      eyeR: { span: 0.3, ease: 'in' },
      stalkL: { span: 0.3, ease: 'in' },
      stalkR: { span: 0.3, ease: 'in' },
      body: { delay: 0.15, span: 0.6, ease: 'in' },
      shell: { delay: 0.35, span: 0.65, ease: 'spring' },
      spiral: { delay: 0.35, span: 0.65, ease: 'spring' },
    },
    'hidden>out': {
      shell: { span: 0.5, ease: 'inOut' },
      spiral: { span: 0.5, ease: 'inOut' },
      body: { delay: 0.25, span: 0.5, ease: 'out' },
      stalkL: { delay: 0.6, span: 0.4, ease: 'outBack' },
      stalkR: { delay: 0.65, span: 0.35, ease: 'outBack' },
      eyeL: { delay: 0.6, span: 0.4, ease: 'outBack' },
      eyeR: { delay: 0.65, span: 0.35, ease: 'outBack' },
    },
  },
}));
