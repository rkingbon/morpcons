/** @mc-source  Receipt: idle ↔ printed — item lines print on, then the total lands with a pop. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, polygon } from '../shapes.js';

const paper = polygon([5, 3], [19, 3], [19, 21], [16.667, 19.5], [14.333, 21], [12, 19.5], [9.667, 21], [7.333, 19.5], [5, 21]);

export default registerMorpCon(defineMorpCon({
  name: 'receipt',
  title: 'Receipt',
  category: 'commerce',
  tier: 'paid',
  tags: ['receipt', 'invoice', 'bill', 'order', 'purchase', 'printed', 'total', 'transaction'],
  states: ['idle', 'printed'],
  duration: 640,
  parts: {
    paper: { d: paper, origin: [12, 3] },
    head: { d: line(8.5, 7, 12.5, 7) },
    item1: { d: line(8.5, 10.5, 15.5, 10.5), draw: 0, printed: { draw: 1 } },
    item2: { d: line(8.5, 13.5, 13.5, 13.5), draw: 0, printed: { draw: 1 } },
    total: { d: line(8.5, 16.5, 15.5, 16.5), origin: [12, 16.5], draw: 0, printed: { draw: 1 } },
  },
  transitions: {
    'idle>printed': {
      paper: { span: 0.5, hop: 1 },
      item1: { delay: 0.1, span: 0.3, ease: 'out' },
      item2: { delay: 0.32, span: 0.3, ease: 'out' },
      total: { delay: 0.55, span: 0.45, ease: 'out', pop: 0.25 },
    },
    'printed>idle': { total: { span: 0.4 }, item2: { delay: 0.15, span: 0.4 }, item1: { delay: 0.3, span: 0.4 } },
  },
}));
