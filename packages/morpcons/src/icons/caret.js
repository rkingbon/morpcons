/** @mc-source  Caret: right ↔ down — the triangle turns a quarter and fills as its section opens. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { polygon } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'caret',
  title: 'Caret',
  category: 'pointers',
  tier: 'free',
  tags: ['caret', 'triangle', 'disclosure', 'toggle', 'tree', 'expand'],
  states: ['right', 'down'],
  duration: 360,
  parts: {
    caret: { d: polygon([9, 6.5], [15.5, 12], [9, 17.5]), origin: [12, 12], down: { rotate: 90, fill: 1 } },
  },
  timing: { caret: { ease: 'outBack' } },
}));
