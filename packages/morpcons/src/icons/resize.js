/** @mc-source  Resize: idle ↔ resizing — the diagonal double arrow stretches out to the corners. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly } from '../shapes.js';

// corner-style arrowheads: an L whose corner is the tip
const ne = (x, y, s) => poly([x - s, y], [x, y], [x, y + s]);
const sw = (x, y, s) => poly([x + s, y], [x, y], [x, y - s]);

export default registerMorpCon(defineMorpCon({
  name: 'resize',
  title: 'Resize',
  category: 'cursors',
  tier: 'paid',
  tags: ['resize', 'scale', 'stretch', 'corner', 'cursor', 'size'],
  states: ['idle', 'resizing'],
  duration: 480,
  parts: {
    shaft: { d: line(7.5, 16.5, 16.5, 7.5), resizing: { d: line(4, 20, 20, 4) } },
    headA: { d: ne(16.5, 7.5, 5), resizing: { d: ne(20, 4, 6) } },
    headB: { d: sw(7.5, 16.5, 5), resizing: { d: sw(4, 20, 6) } },
  },
  timing: { shaft: { ease: 'outBack' }, headA: { ease: 'outBack' }, headB: { ease: 'outBack' } },
}));
