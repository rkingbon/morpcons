/** @mc-source  Deselect: selected ↔ cleared — an x sweeps across the selection while its corner brackets and the two checks fade back. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly } from '../shapes.js';

const corner = (d) => ({ d, origin: [12, 12], cleared: { opacity: 0.3, scale: 0.92 } });
const check = (x, y) => ({ d: poly([x, y + 1.5], [x + 1.5, y + 3], [x + 4.5, y]), cleared: { draw: 0 } });

export default registerMorpCon(defineMorpCon({
  name: 'deselect',
  title: 'Deselect',
  category: 'cursors',
  tier: 'paid',
  tags: ['deselect', 'clear selection', 'select none', 'unselect', 'cancel', 'selection'],
  states: ['selected', 'cleared'],
  duration: 600,
  parts: {
    tl: corner(poly([3, 7], [3, 3], [7, 3])),
    tr: corner(poly([17, 3], [21, 3], [21, 7])),
    br: corner(poly([21, 17], [21, 21], [17, 21])),
    bl: corner(poly([7, 21], [3, 21], [3, 17])),
    c1: check(6.5, 7),
    c2: check(13, 13.5),
    x1: { d: line(7, 7, 17, 17), draw: 0, cleared: { draw: 1 } },
    x2: { d: line(17, 7, 7, 17), draw: 0, cleared: { draw: 1 } },
  },
  transitions: {
    'selected>cleared': {
      x1: { span: 0.45, ease: 'out' },
      x2: { delay: 0.2, span: 0.45, ease: 'out' },
      c1: { delay: 0.3, span: 0.4 },
      c2: { delay: 0.35, span: 0.4 },
      tl: { delay: 0.45, span: 0.55 },
      tr: { delay: 0.45, span: 0.55 },
      br: { delay: 0.45, span: 0.55 },
      bl: { delay: 0.45, span: 0.55 },
    },
  },
}));
