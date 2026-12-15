/** @mc-source  Direct Select: idle ↔ node-selected — the hollow arrow touches the anchor and it fills solid. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, polygon, rect } from '../shapes.js';

const pointer = (x, y, L) => polygon([x, y], [x + L, y + L * 0.4], [x + L * 0.55, y + L * 0.55], [x + L * 0.4, y + L]);

export default registerMorpCon(defineMorpCon({
  name: 'direct-select',
  title: 'Direct Select',
  category: 'cursors',
  tier: 'paid',
  tags: ['direct select', 'node', 'anchor', 'vector', 'path', 'point'],
  states: ['idle', 'node-selected'],
  duration: 480,
  parts: {
    left: { d: blob([[3, 19], [4.5, 14.5], [6.5, 11.5]], { closed: false }) },
    right: { d: blob([[11.5, 7.5], [16, 4.5], [21, 4]], { closed: false }) },
    anchor: { d: rect(6.5, 6.5, 5, 5, 0.5), origin: [9, 9], 'node-selected': { fill: 1 } },
    pointer: { d: pointer(14, 14, 7.5), 'node-selected': { d: pointer(12.5, 12.5, 8.5) } },
  },
  transitions: {
    'idle>node-selected': { pointer: { span: 0.5, ease: 'out' }, anchor: { delay: 0.45, span: 0.55, pop: 0.2 } },
    'node-selected>idle': { anchor: { span: 0.45 }, pointer: { delay: 0.2, span: 0.8 } },
  },
}));
