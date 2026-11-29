/** @mc-source  Drag idle ↔ grabbing — the grip dots tighten toward the center. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle } from '../shapes.js';

const dots = {};
[9, 15].forEach((x, c) => {
  [5, 12, 19].forEach((y, r) => {
    const gx = x < 12 ? 10 : 14;
    const gy = 12 + (y - 12) * 0.62;
    dots[`d${c}${r}`] = { d: circle(x, y, 1), fill: 1, grabbing: { d: circle(gx, gy, 0.6) } };
  });
});

export default registerMorpCon(defineMorpCon({
  name: 'drag',
  title: 'Drag Handle',
  category: 'navigation',
  tier: 'paid',
  tags: ['drag', 'grip', 'handle', 'reorder', 'move', 'grab', 'grabbing', 'sortable'],
  states: ['idle', 'grabbing'],
  duration: 360,
  parts: dots,
  timing: Object.fromEntries(Object.keys(dots).map((k) => [k, { ease: 'outBack' }])),
}));
