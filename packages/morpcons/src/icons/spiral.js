/** @mc-source  Spiral: idle ↔ spinning — the coil draws outward from its centre to full size and keeps turning slowly. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob } from '../shapes.js';

// Archimedean spiral from the centre outward, 2.6 turns
const TURNS = 2.6;
const N = 40;
const PTS = Array.from({ length: N + 1 }, (_, i) => {
  const t = i / N;
  const a = t * TURNS * 2 * Math.PI - Math.PI / 2;
  const r = 0.4 + t * 9.1;
  return [12 + r * Math.cos(a), 12 + r * Math.sin(a)];
});

export default registerMorpCon(defineMorpCon({
  name: 'spiral',
  title: 'Spiral',
  category: 'geometry',
  tier: 'free',
  tags: ['spiral', 'swirl', 'coil', 'hypnotic', 'loop'],
  states: ['idle', 'spinning'],
  duration: 760,
  parts: {
    coil: { d: blob(PTS, { closed: false }), origin: [12, 12], draw: 0.62, scale: 1.25, spinning: { draw: 1, scale: 1 } },
  },
  timing: {
    coil: { span: 1, ease: 'out' },
  },
  loops: {
    spinning: (t) => ({ coil: { rotate: t * 0.09 } }),
  },
}));
