/** @mc-source  Right Click: idle ↔ menu-open — the arrow steps up-left and a context menu pops out at its tip. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, polygon, rect } from '../shapes.js';

const pointer = (x, y, L) => polygon([x, y], [x + L, y + L * 0.4], [x + L * 0.55, y + L * 0.55], [x + L * 0.4, y + L]);

export default registerMorpCon(defineMorpCon({
  name: 'right-click',
  title: 'Right Click',
  category: 'cursors',
  tier: 'paid',
  tags: ['right click', 'context menu', 'secondary', 'options', 'mouse', 'menu'],
  states: ['idle', 'menu-open'],
  duration: 560,
  parts: {
    pointer: { d: pointer(4.5, 4.5, 15), 'menu-open': { d: pointer(3, 3, 10) } },
    menu: { d: rect(10.5, 10.5, 1, 1, 0.5), opacity: 0, 'menu-open': { d: rect(10.5, 10.5, 11, 11, 2), opacity: 1 } },
    item1: { d: line(14, 14.5, 18, 14.5), draw: 0, 'menu-open': { draw: 1 } },
    item2: { d: line(14, 18, 16.5, 18), draw: 0, 'menu-open': { draw: 1 } },
  },
  transitions: {
    'idle>menu-open': {
      pointer: { span: 0.45, ease: 'out' },
      menu: { delay: 0.25, span: 0.5, ease: 'outBack' },
      item1: { delay: 0.6, span: 0.3, ease: 'out' },
      item2: { delay: 0.7, span: 0.3, ease: 'out' },
    },
    'menu-open>idle': {
      item1: { span: 0.25 },
      item2: { span: 0.25 },
      menu: { delay: 0.1, span: 0.45, ease: 'in' },
      pointer: { delay: 0.35, span: 0.65 },
    },
  },
}));
