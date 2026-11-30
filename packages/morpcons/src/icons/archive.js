/** @mc-source  Archive → Archived — the lid lifts, a document drops into the box, the lid closes. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, rect } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'archive',
  title: 'Archive',
  category: 'documents',
  tier: 'paid',
  tags: ['archive', 'box', 'store', 'file away', 'archived', 'storage', 'inbox'],
  states: ['idle', 'archived'],
  duration: 640,
  parts: {
    lid: { d: rect(2, 3, 20, 5, 1), origin: [3, 8] },
    box: { d: 'M 4 8 L 4 19 A 2 2 0 0 0 6 21 L 18 21 A 2 2 0 0 0 20 19 L 20 8' },
    slot: { d: line(10, 12, 14, 12), archived: { d: line(12, 12, 12, 12), draw: 0 } },
    item: { d: rect(9, 12, 6, 6, 1), y: -12, opacity: 0, archived: { y: 0, opacity: 1, fill: 1 } },
  },
  transitions: {
    'idle>archived': {
      lid: { hop: 4.5, wiggle: -6, span: 0.8 },
      slot: { span: 0.35 },
      item: { delay: 0.2, span: 0.6, ease: 'outBack' },
      box: { delay: 0.65, span: 0.35, pop: 0.04 },
    },
    'archived>idle': {
      lid: { hop: 4.5, span: 0.8 },
      item: { span: 0.6, ease: 'in' },
      slot: { delay: 0.55, span: 0.45, ease: 'out' },
    },
  },
}));
