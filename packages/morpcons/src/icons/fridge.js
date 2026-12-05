/** @mc-source  Fridge: closed ↔ open — the upper door swings out on its left hinge, revealing two shelves and a glowing light inside. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, circle, line } from '../shapes.js';

const k = 0.3;
// Top compartment walls (open U) and the door, built from the same corner points so they coincide when closed.
const cabinet = blob([[7, 13, 0], [7, 2.5, k], [19, 2.5, k], [19, 13, 0]], { closed: false });
const doorClosed = blob([[7, 13, 0], [7, 2.5, k], [19, 2.5, k], [19, 13, 0]]);
const doorOpen = blob([[7, 13, 0], [7, 2.5, k], [3, 4, k], [3, 12, 0]]);

export default registerMorpCon(defineMorpCon({
  name: 'fridge',
  title: 'Fridge',
  category: 'household',
  tier: 'free',
  tags: ['fridge', 'refrigerator', 'kitchen', 'cold', 'appliance'],
  states: ['closed', 'open'],
  duration: 600,
  parts: {
    cabinet: { d: cabinet },
    freezer: { d: 'M 7 13 L 7 19.5 C 7 20.6 7.9 21.5 9 21.5 L 17 21.5 C 18.1 21.5 19 20.6 19 19.5 L 19 13 Z' },
    lower: { d: line(16, 15.5, 16, 18) },
    shelf1: { d: line(9.5, 6.8, 16.5, 6.8), draw: 0, opacity: 0, open: { draw: 1, opacity: 1 } },
    shelf2: { d: line(9.5, 10.2, 16.5, 10.2), draw: 0, opacity: 0, open: { draw: 1, opacity: 1 } },
    light: { d: circle(12, 4.6, 0.5), origin: [12, 4.6], fill: 1, opacity: 0, open: { opacity: 1 } },
    door: { d: doorClosed, open: { d: doorOpen } },
    handle: { d: line(16, 6, 16, 9.5), open: { d: line(4.2, 6.5, 4.2, 9), opacity: 0 } },
  },
  transitions: {
    'closed>open': {
      handle: { span: 0.4 },
      door: { span: 0.8, ease: 'outBack' },
      shelf1: { delay: 0.35, span: 0.55, ease: 'out' },
      shelf2: { delay: 0.45, span: 0.55, ease: 'out' },
      light: { delay: 0.5, span: 0.5, pop: 0.6 },
    },
    'open>closed': {
      light: { span: 0.3 }, shelf1: { span: 0.4 }, shelf2: { span: 0.4 },
      door: { delay: 0.1, span: 0.75, ease: 'in' },
      handle: { delay: 0.6, span: 0.4 },
    },
  },
}));
