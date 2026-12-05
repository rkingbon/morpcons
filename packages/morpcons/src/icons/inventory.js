/** @mc-source  Inventory: idle ↔ counted — beside the box stack, the clipboard rows tick off one after the other. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly, rect } from '../shapes.js';

const row = (y) => ({ d: line(12.5, y, 18.5, y), counted: { d: line(16.5, y, 18.5, y) } });
const tick = (y) => ({ d: poly([12, y], [13.3, y + 1.3], [15, y - 1]), draw: 0, counted: { draw: 1 } });

export default registerMorpCon(defineMorpCon({
  name: 'inventory',
  title: 'Inventory',
  category: 'shipping',
  tier: 'paid',
  tags: ['inventory', 'stock', 'stocktake', 'count', 'sku'],
  states: ['idle', 'counted'],
  duration: 600,
  parts: {
    boxA: { d: rect(2.5, 14, 5.5, 7, 0.8) },
    boxB: { d: rect(3, 8.5, 4.5, 5.5, 0.8) },
    board: { d: rect(10, 4, 11, 17, 1.5) },
    clip: { d: line(13.5, 3.5, 17.5, 3.5) },
    r1: row(10),
    r2: row(15),
    c1: tick(10),
    c2: tick(15),
  },
  transitions: {
    'idle>counted': {
      r1: { span: 0.4 }, c1: { delay: 0.2, span: 0.35, ease: 'out' },
      r2: { delay: 0.4, span: 0.4 }, c2: { delay: 0.6, span: 0.4, ease: 'out' },
      board: { delay: 0.85, span: 0.15, pop: 0.04 },
    },
    'counted>idle': { c1: { span: 0.4 }, c2: { span: 0.4 }, r1: { delay: 0.3, span: 0.7 }, r2: { delay: 0.3, span: 0.7 } },
  },
}));
