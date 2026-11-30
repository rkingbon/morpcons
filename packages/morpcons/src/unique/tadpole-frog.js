/** @mc-source  Tadpole → Frog — the tail shrinks away, the round body grows into a frog's face and two eyes pop up. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { align, blob, circle, ellipsePts } from '../shapes.js';

// Frog, front view: two eye bumps on top, wide face. 16 points, clockwise from the left eye.
const frog = [
  [7.4, 4.4], [10, 5.6], [12, 7.4, 0.6], [14, 5.6], [16.6, 4.4], [19.4, 5.8], [19.9, 8.8], [20.7, 12.4],
  [20, 16.2], [17.4, 18.9], [12, 19.9], [6.6, 18.9], [4, 16.2], [3.3, 12.4], [4.1, 8.8], [4.6, 5.8],
];
// Tadpole body: a plump oval on the left, lined up with the frog.
const tadpole = align(
  ellipsePts(8.6, 12, 5.4, 4.8, 16).map(([x, y]) => {
    const t = Math.max(0, (x - 8.6) / 5.4);
    return [x, 12 + (y - 12) * (1 - 0.4 * t * t)];
  }),
  frog,
);

export default registerMorpCon(defineMorpCon({
  name: 'tadpole-frog',
  title: 'Tadpole to Frog',
  category: 'nature',
  tier: 'paid',
  tags: ['tadpole', 'frog', 'toad', 'pond', 'grow', 'change', 'metamorphosis', 'transform', 'animal'],
  states: ['tadpole', 'frog'],
  duration: 680,
  parts: {
    body: { d: blob(tadpole), frog: { d: blob(frog) } },
    tail: {
      d: blob([[14, 12], [16.4, 10], [18.6, 13.6], [21, 11.4]], { closed: false }),
      origin: [14, 12],
      frog: { draw: 0, opacity: 0 },
    },
    eyeL: { d: circle(7, 10.4, 1), fill: 1, frog: { d: circle(7.4, 7.6, 1) } },
    eyeR: { d: circle(16.6, 7.6, 1), fill: 1, scale: 0, origin: [16.6, 7.6], frog: { scale: 1 } },
    smile: { d: blob([[8, 13.8], [12, 16], [16, 13.8]], { closed: false }), draw: 0, frog: { draw: 1 } },
  },
  transitions: {
    'tadpole>frog': {
      tail: { span: 0.45, ease: 'in' },
      body: { delay: 0.2, span: 0.75, ease: 'spring', hop: 1.5 },
      eyeL: { delay: 0.2, span: 0.75, ease: 'spring' },
      eyeR: { delay: 0.6, span: 0.4, ease: 'outBack' },
      smile: { delay: 0.65, span: 0.35 },
    },
    'frog>tadpole': {
      smile: { span: 0.25 },
      eyeR: { span: 0.25 },
      body: { delay: 0.15, span: 0.7, ease: 'inOut' },
      eyeL: { delay: 0.15, span: 0.7, ease: 'inOut' },
      tail: { delay: 0.55, span: 0.45, ease: 'out' },
    },
  },
  loops: {
    tadpole: (t) => ({ tail: { rotate: Math.sin(t / 160) * 9 } }),
  },
}));
