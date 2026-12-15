/** @mc-source  Excavator: idle ↔ digging — the boom lowers, the stick curls in and the bucket scoops down into the ground. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { poly, rect } from '../shapes.js';

// Bucket: a C-shaped scoop hung from the wrist, rotated by `a` degrees.
const scoop = [[0, 0], [1.6, 2.6], [0, 4.6], [-2.6, 3.6]];
const bucket = (wx, wy, a) => {
  const r = (a * Math.PI) / 180, c = Math.cos(r), s = Math.sin(r);
  return poly(...scoop.map(([x, y]) => [wx + x * c - y * s, wy + x * s + y * c]));
};

export default registerMorpCon(defineMorpCon({
  name: 'excavator',
  title: 'Excavator',
  category: 'vehicles',
  tier: 'paid',
  tags: ['excavator', 'digger', 'construction', 'backhoe'],
  states: ['idle', 'digging'],
  duration: 700,
  parts: {
    tracks: { d: rect(2, 17, 11, 4, 2) },
    cab: { d: poly([3.5, 17], [3.5, 10.5], [8, 10.5], [10, 13.5], [12, 13.5], [12, 17]) },
    arm: { d: poly([10.5, 13.5], [14.5, 5], [19, 8]), digging: { d: poly([10.5, 13.5], [16, 8], [17.5, 15]) } },
    bucket: { d: bucket(19, 8, -10), digging: { d: bucket(17.5, 15, 40) } },
  },
  loops: {
    digging: (t) => {
      const y = 0.4 * Math.sin(t / 260);
      return { bucket: { y, rotate: 0 }, arm: { y: y * 0.3 } };
    },
  },
  transitions: {
    'idle>digging': { arm: { span: 0.8, ease: 'inOut' }, bucket: { delay: 0.1, span: 0.9, ease: 'outBack' } },
    'digging>idle': { bucket: { span: 0.8, ease: 'inOut' }, arm: { delay: 0.15, span: 0.85, ease: 'inOut' } },
  },
}));
