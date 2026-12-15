/** @mc-source  Reorder: idle ↔ moved — the boxed row lifts, slides down past the row below and settles while that row moves up. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, rect } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'reorder',
  title: 'Reorder',
  category: 'cursors',
  tier: 'paid',
  tags: ['reorder', 'rearrange', 'sort', 'drag', 'move row', 'list'],
  states: ['idle', 'moved'],
  duration: 560,
  parts: {
    rowB: { d: line(4, 13.5, 20, 13.5), moved: { d: line(4, 4.5, 20, 4.5) } },
    rowC: { d: line(4, 19.5, 14, 19.5) },
    card: { d: rect(3, 3, 18, 6.5, 2), origin: [12, 6.25], moved: { y: 6 } },
    grip: { d: circle(7, 6.25, 1), fill: 1, moved: { y: 6 } },
  },
  transitions: {
    'idle>moved': {
      card: { ease: 'inOut', pop: 0.08 },
      grip: { ease: 'inOut' },
      rowB: { delay: 0.15, span: 0.85, ease: 'inOut' },
    },
    'moved>idle': {
      card: { ease: 'inOut', pop: 0.08 },
      grip: { ease: 'inOut' },
      rowB: { delay: 0.15, span: 0.85, ease: 'inOut' },
    },
  },
}));
