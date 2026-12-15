/** @mc-source  Copy Cursor: idle ↔ copying — the pointer eases up-left to make room and a plus badge pops in at its lower right. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, polygon } from '../shapes.js';

const ptr = (x, y, s) => polygon([x, y], [x + 16 * s, y + 6.5 * s], [x + 9.5 * s, y + 9.5 * s], [x + 6.5 * s, y + 16 * s]);

export default registerMorpCon(defineMorpCon({
  name: 'cursor-copy',
  title: 'Copy Cursor',
  category: 'cursors',
  tier: 'paid',
  tags: ['copy cursor', 'duplicate', 'alt drag', 'add', 'cursor', 'plus'],
  states: ['idle', 'copying'],
  duration: 480,
  parts: {
    pointer: { d: ptr(5, 5, 0.85), copying: { d: ptr(3.5, 3.5, 0.8) } },
    plusH: { d: line(17.5, 17.5, 17.5, 17.5), origin: [17.5, 17.5], opacity: 0, copying: { d: line(14, 17.5, 21, 17.5), opacity: 1 } },
    plusV: { d: line(17.5, 17.5, 17.5, 17.5), origin: [17.5, 17.5], opacity: 0, copying: { d: line(17.5, 14, 17.5, 21), opacity: 1 } },
  },
  transitions: {
    'idle>copying': {
      pointer: { span: 0.5, ease: 'inOut' },
      plusH: { delay: 0.35, span: 0.65, ease: 'outBack', pop: 0.15 },
      plusV: { delay: 0.4, span: 0.6, ease: 'outBack', pop: 0.15 },
    },
    'copying>idle': {
      plusV: { span: 0.4 },
      plusH: { span: 0.4 },
      pointer: { delay: 0.25, span: 0.75, ease: 'inOut' },
    },
  },
}));
