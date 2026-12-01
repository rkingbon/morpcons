/** @mc-source  Telescope: idle ↔ observing — the tube tilts up on its tripod and a star twinkles at its end. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, polygon, sparkle } from '../shapes.js';

const PIVOT = [11, 13];
const tube = { d: polygon([7, 11.5], [19, 10], [19, 16], [7, 14.5]), origin: PIVOT, rotate: -20, observing: { rotate: -34 } };

export default registerMorpCon(defineMorpCon({
  name: 'telescope',
  title: 'Telescope',
  category: 'lab',
  tier: 'free',
  tags: ['telescope', 'astronomy', 'stars', 'space', 'observe'],
  states: ['idle', 'observing'],
  duration: 600,
  parts: {
    tube,
    mount: { d: line(11, 14.5, 11, 16.5) },
    legL: { d: line(11, 16.5, 7, 21.5) },
    legR: { d: line(11, 16.5, 15, 21.5) },
    star: { d: sparkle(20, 3.8, 1.9, 0.55), origin: [20, 3.8], scale: 0, opacity: 0, observing: { scale: 1, opacity: 1 } },
  },
  loops: {
    observing: (t) => ({ star: { scale: 1 + 0.18 * Math.sin(t / 160), rotate: 8 * Math.sin(t / 320) } }),
  },
  transitions: {
    'idle>observing': { tube: { span: 0.7, ease: 'outBack' }, star: { delay: 0.5, span: 0.5, ease: 'outBack' } },
    'observing>idle': { star: { span: 0.35 }, tube: { delay: 0.2, span: 0.8 } },
  },
}));
