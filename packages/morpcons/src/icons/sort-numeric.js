/** @mc-source  Sort 1 to 9: asc ↔ desc — the 1 and 9 trade places, shrinking as they pass, and the arrow turns over. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, poly } from '../shapes.js';

const ONE = [6.5, 7];
const NINE = [6.5, 17];
const ARROW = [17, 12];

export default registerMorpCon(defineMorpCon({
  name: 'sort-numeric',
  title: 'Sort 1 to 9',
  category: 'type',
  tier: 'paid',
  tags: ['sort', 'numeric', '1 to 9', 'order', 'ascending', 'descending'],
  states: ['asc', 'desc'],
  duration: 520,
  parts: {
    one: { d: poly([4.6, 5.4], [7, 3.5], [7, 10.5]), origin: ONE, desc: { y: 10 } },
    bowl: { d: circle(6.4, 15.9, 2.6), origin: NINE, desc: { y: -10 } },
    tail: { d: 'M 9 15.9 L 9 18 C 9 19.6 7.8 20.5 6.2 20.5 L 4.8 20.5', origin: NINE, desc: { y: -10 } },
    shaft: { d: line(17, 4, 17, 20), origin: ARROW, desc: { rotate: 180 } },
    head: { d: poly([13.5, 16.5], [17, 20], [20.5, 16.5]), origin: ARROW, desc: { rotate: 180 } },
  },
  timing: {
    one: { pop: -0.9 },
    bowl: { pop: -0.9 },
    tail: { pop: -0.9 },
    shaft: { pop: -0.6 },
    head: { pop: -0.6 },
  },
}));
