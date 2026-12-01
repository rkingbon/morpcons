/** @mc-source  Sort A to Z: asc ↔ desc — A and Z trade places, shrinking as they pass, and the arrow turns over. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly } from '../shapes.js';

const A = [6.5, 7];
const Z = [6.5, 17];
const ARROW = [17, 12];

export default registerMorpCon(defineMorpCon({
  name: 'sort-alpha',
  title: 'Sort A to Z',
  category: 'type',
  tier: 'free',
  tags: ['sort', 'a to z', 'alphabetical', 'order', 'ascending', 'descending'],
  states: ['asc', 'desc'],
  duration: 520,
  parts: {
    aLegs: { d: poly([3.5, 10.5], [6.5, 3.5], [9.5, 10.5]), origin: A, desc: { y: 10 } },
    aBar: { d: line(4.7, 8.3, 8.3, 8.3), origin: A, desc: { y: 10 } },
    z: { d: poly([3.5, 13.5], [9.5, 13.5], [3.5, 20.5], [9.5, 20.5]), origin: Z, desc: { y: -10 } },
    shaft: { d: line(17, 4, 17, 20), origin: ARROW, desc: { rotate: 180 } },
    head: { d: poly([13.5, 16.5], [17, 20], [20.5, 16.5]), origin: ARROW, desc: { rotate: 180 } },
  },
  timing: {
    aLegs: { pop: -0.9 },
    aBar: { pop: -0.9 },
    z: { pop: -0.9 },
    shaft: { pop: -0.6 },
    head: { pop: -0.6 },
  },
}));
