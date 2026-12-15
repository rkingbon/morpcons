/** @mc-source  Trowel: idle ↔ spreading — the plastering trowel drops onto the surface and sweeps left, laying down a layer of mortar behind it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, rect } from '../shapes.js';

const DROP = 3;
const tool = (d) => ({ d, spreading: { y: DROP, x: -3 } });

export default registerMorpCon(defineMorpCon({
  name: 'trowel',
  title: 'Trowel',
  category: 'workshop',
  tier: 'paid',
  tags: ['trowel', 'plaster', 'masonry', 'mortar'],
  states: ['idle', 'spreading'],
  duration: 620,
  parts: {
    blade: tool(rect(6, 12, 14, 3, 1)),
    post: tool(line(13, 9, 13, 12)),
    handle: tool(rect(9.5, 5, 7, 3.5, 1.75)),
    layer: { d: line(21, 20, 21, 20), opacity: 0, spreading: { d: line(21, 20, 4, 20), opacity: 1 } },
  },
  loops: {
    spreading: (t) => {
      const x = 1.2 * Math.sin(t / 260);
      return { blade: { x }, post: { x }, handle: { x } };
    },
  },
  transitions: {
    'idle>spreading': {
      blade: { span: 0.75, ease: 'out' },
      post: { span: 0.75, ease: 'out' },
      handle: { span: 0.75, ease: 'out' },
      layer: { delay: 0.25, span: 0.75, ease: 'out' },
    },
    'spreading>idle': {
      layer: { span: 0.4 },
      blade: { delay: 0.2, span: 0.8, ease: 'outBack' },
      post: { delay: 0.2, span: 0.8, ease: 'outBack' },
      handle: { delay: 0.2, span: 0.8, ease: 'outBack' },
    },
  },
}));
