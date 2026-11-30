/** @mc-source  Love Letter: sealed → open → heart — the flap lifts, a heart rises out, and the envelope reshapes into a big heart. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { align, blob, poly, resample } from '../shapes.js';

// Heart outline, 14 points clockwise from the top dip.
const heart = [
  [12, 7.6, 0], [14, 5.2], [16.9, 4.3], [19.7, 5.7], [21, 8.8], [20.1, 12.4], [16.6, 16.4],
  [12, 20.4, 0], [7.4, 16.4], [3.9, 12.4], [3, 8.8], [4.3, 5.7], [7.1, 4.3], [10, 5.2],
];
const envelope = align(resample([[3, 9, 0], [21, 9, 0], [21, 20, 0], [3, 20, 0]], 14), heart);

const heartPath = blob(heart);
const C = [12, 12.4]; // heart centre: the small heart scales around it

export default registerMorpCon(defineMorpCon({
  name: 'letter-heart',
  title: 'Letter to Heart',
  category: 'communication',
  tier: 'paid',
  tags: ['letter', 'envelope', 'heart', 'love', 'valentine', 'message', 'like', 'favorite'],
  states: ['sealed', 'open', 'heart'],
  duration: 680,
  parts: {
    // Cuts a small halo around the little heart (wax seal, then the heart rising out); shrinks away for the big heart.
    gap: { role: 'mask', d: heartPath, fill: 1, maskWidth: 2.2, origin: C, scale: 0.26, y: 2.6, open: { scale: 0.42, y: -4.4 }, heart: { scale: 0, y: 0 } },
    body: { d: blob(envelope), mask: 'gap', heart: { d: heartPath } },
    flap: {
      d: poly([3, 9], [12, 15], [21, 9]), mask: 'gap',
      open: { d: poly([3, 9], [12, 2.8], [21, 9]) },
      heart: { d: poly([7, 9], [12, 6], [17, 9]), draw: 0, opacity: 0 },
    },
    little: {
      d: heartPath, fill: 1, origin: C, scale: 0.26, y: 2.6,
      open: { scale: 0.42, y: -4.4 },
      heart: { scale: 1, y: 0 },
    },
  },
  transitions: {
    'sealed>open': {
      flap: { span: 0.55, ease: 'inOut' },
      little: { delay: 0.35, span: 0.65, ease: 'outBack' },
      gap: { delay: 0.35, span: 0.65, ease: 'outBack' },
    },
    'open>heart': {
      flap: { span: 0.35 },
      gap: { span: 0.3 },
      body: { delay: 0.1, span: 0.75, ease: 'spring' },
      little: { delay: 0.15, span: 0.75, ease: 'inOut', pop: 0.12 },
    },
    'sealed>heart': {
      gap: { span: 0.3 },
      flap: { span: 0.35 },
      body: { delay: 0.1, span: 0.75, ease: 'spring' },
      little: { delay: 0.15, span: 0.75, ease: 'inOut', pop: 0.12 },
    },
    'heart>open': {
      little: { span: 0.75, ease: 'inOut' },
      body: { delay: 0.1, span: 0.75, ease: 'inOut' },
      gap: { span: 0.75, ease: 'inOut' },
      flap: { delay: 0.55, span: 0.45 },
    },
    'heart>sealed': {
      gap: { span: 0.75, ease: 'inOut' },
      little: { span: 0.75, ease: 'inOut' },
      body: { delay: 0.1, span: 0.75, ease: 'inOut' },
      flap: { delay: 0.55, span: 0.45 },
    },
    'open>sealed': {
      little: { span: 0.5, ease: 'inOut' },
      gap: { span: 0.5, ease: 'inOut' },
      flap: { delay: 0.35, span: 0.65, ease: 'inOut' },
    },
  },
  loops: {
    open: (t) => {
      const y = Math.sin(t / 380) * 0.5;
      return { little: { y }, gap: { y } };
    },
  },
}));
