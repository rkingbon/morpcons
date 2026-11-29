/** @mc-source  Undo ↔ Redo — the curved arrow flips over to point the other way. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { poly } from '../shapes.js';

// Undo arrow; redo is its mirror (x → 24 − x). Cubic curves (not arcs) so the
// mirror morphs: the flip reads like the arrow turning over in 3D.
const curve = (m) => {
  const X = (x) => (m ? 24 - x : x);
  return `M ${X(4)} 9 L ${X(14.5)} 9 C ${X(17.5)} 9 ${X(20)} 11.5 ${X(20)} 14.5 C ${X(20)} 17.5 ${X(17.5)} 20 ${X(14.5)} 20 L ${X(11)} 20`;
};
const head = (m) => {
  const X = (x) => (m ? 24 - x : x);
  return poly([X(9), 14], [X(4), 9], [X(9), 4]);
};

export default registerMorpCon(defineMorpCon({
  name: 'undo',
  title: 'Undo / Redo',
  category: 'actions',
  tier: 'paid',
  tags: ['undo', 'redo', 'back', 'revert', 'history', 'restore', 'repeat'],
  states: ['undo', 'redo'],
  duration: 480,
  parts: {
    curve: { d: curve(false), redo: { d: curve(true) } },
    head: { d: head(false), redo: { d: head(true) } },
  },
  timing: {
    curve: { ease: 'inOut', hop: 1 },
    head: { ease: 'inOut', hop: 1 },
  },
}));
