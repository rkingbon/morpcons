/** @mc-source  Expand ↔ Collapse — each corner arrow spins half a turn in place to point the other way. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly } from '../shapes.js';

// Each arrow turns 180° about its own midpoint: the head ends up at the inner end.
const A = [17.5, 6.5];
const B = [6.5, 17.5];

export default registerMorpCon(defineMorpCon({
  name: 'expand',
  title: 'Expand / Collapse',
  category: 'navigation',
  tier: 'free',
  tags: ['expand', 'collapse', 'maximize', 'minimize', 'resize', 'enlarge', 'shrink', 'arrows'],
  states: ['collapsed', 'expanded'],
  duration: 480,
  parts: {
    headA: { d: poly([15, 3], [21, 3], [21, 9]), origin: A, expanded: { rotate: 180 } },
    shaftA: { d: line(21, 3, 14, 10), origin: A, expanded: { rotate: 180 } },
    headB: { d: poly([9, 21], [3, 21], [3, 15]), origin: B, expanded: { rotate: 180 } },
    shaftB: { d: line(3, 21, 10, 14), origin: B, expanded: { rotate: 180 } },
  },
  timing: {
    headA: { ease: 'outBack' },
    shaftA: { ease: 'outBack' },
    headB: { delay: 0.08, span: 0.92, ease: 'outBack' },
    shaftB: { delay: 0.08, span: 0.92, ease: 'outBack' },
  },
}));
