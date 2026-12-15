/** @mc-source  Corner Arrow: down-right ↔ up-right — the riser swings through the corner to the other side while the head slides along, still pointing right. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { poly } from '../shapes.js';

// riser from (4, y0) to the bend, rounded corner, then right to x 20 at height y
const body = (y0, y) => {
  const s = Math.sign(y - y0);
  return `M 4 ${y0} L 4 ${y - 4 * s} C 4 ${y - 1.8 * s} 5.8 ${y} 8 ${y} L 20 ${y}`;
};
const head = (y) => poly([15, y - 5], [20, y], [15, y + 5]);

export default registerMorpCon(defineMorpCon({
  name: 'arrow-corner',
  title: 'Corner Arrow',
  category: 'pointers',
  tier: 'paid',
  tags: ['corner', 'turn', 'arrow', 'elbow', 'bend', 'direction'],
  states: ['down-right', 'up-right'],
  duration: 520,
  parts: {
    body: { d: body(4, 15), 'up-right': { d: body(20, 9) } },
    head: { d: head(15), 'up-right': { d: head(9) } },
  },
  timing: { body: { ease: 'inOut' }, head: { ease: 'inOut' } },
}));
