/** @mc-source  Boat → Anchor — the sails roll up into the anchor's ring, the mast becomes its shank and the hull curls into its arms. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { align, blob, ellipsePts, line, poly, resample } from '../shapes.js';

// Mainsail: a triangle against the mast. 9 points.
const sail = resample([[12, 3, 0], [19, 12.5, 0], [12, 12.5, 0]], 9);
// Anchor ring: a small circle with the same 9 points, lined up with the sail.
const ring = align(ellipsePts(12, 4.7, 2.2, 2.2, 9), sail);

export default registerMorpCon(defineMorpCon({
  name: 'boat-anchor',
  title: 'Boat to Anchor',
  category: 'travel',
  tier: 'paid',
  tags: ['boat', 'sailboat', 'anchor', 'harbor', 'sea', 'sailing', 'cruise', 'dock', 'stop', 'nautical'],
  states: ['sailing', 'anchored'],
  duration: 680,
  parts: {
    sail: { d: blob(sail), origin: [12, 19], anchored: { d: blob(ring) } },
    jib: {
      d: blob([[12, 5.5, 0], [12, 12.5, 0], [6.5, 12.5, 0]]),
      origin: [12, 12.5], anchored: { scale: 0, opacity: 0 },
    },
    mast: { d: line(12, 3, 12, 15), origin: [12, 19], anchored: { d: line(12, 6.9, 12, 20.4) } },
    deck: { d: line(3, 15, 21, 15), origin: [12, 19], anchored: { d: line(8, 10, 16, 10) } },
    hull: {
      d: blob([[3, 15, 0], [6, 19.5, 0], [12, 19.5, 0], [18, 19.5, 0], [21, 15, 0]], { closed: false }),
      origin: [12, 19],
      anchored: { d: blob([[4.2, 13.4], [6.6, 17.8], [12, 20.4], [17.4, 17.8], [19.8, 13.4]], { closed: false }) },
    },
    flukeL: { d: poly([2.6, 15.4], [4.2, 13.2], [6.8, 14]), draw: 0, anchored: { draw: 1 } },
    flukeR: { d: poly([21.4, 15.4], [19.8, 13.2], [17.2, 14]), draw: 0, anchored: { draw: 1 } },
  },
  transitions: {
    'sailing>anchored': {
      jib: { span: 0.35, ease: 'in' },
      sail: { delay: 0.1, span: 0.65, ease: 'inOut' },
      mast: { delay: 0.15, span: 0.6, ease: 'inOut' },
      deck: { delay: 0.15, span: 0.6, ease: 'inOut' },
      hull: { delay: 0.2, span: 0.6, ease: 'inOut', hop: 1.5 },
      flukeL: { delay: 0.75, span: 0.25, ease: 'out' },
      flukeR: { delay: 0.75, span: 0.25, ease: 'out' },
    },
    'anchored>sailing': {
      flukeL: { span: 0.2 },
      flukeR: { span: 0.2 },
      hull: { delay: 0.1, span: 0.6, ease: 'inOut' },
      mast: { delay: 0.15, span: 0.6, ease: 'inOut' },
      deck: { delay: 0.15, span: 0.6, ease: 'inOut' },
      sail: { delay: 0.2, span: 0.65, ease: 'inOut' },
      jib: { delay: 0.6, span: 0.4, ease: 'outBack' },
    },
  },
  loops: {
    sailing: (t) => {
      const r = Math.sin(t / 650) * 2;
      return { sail: { rotate: r }, jib: { rotate: r }, mast: { rotate: r }, deck: { rotate: r }, hull: { rotate: r } };
    },
  },
}));
