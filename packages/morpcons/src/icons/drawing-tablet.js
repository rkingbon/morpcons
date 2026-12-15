/** @mc-source  Drawing Tablet: idle ↔ drawing — the pen dips onto the pad and a curve draws out across the active area up to its tip. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, polygon, rect } from '../shapes.js';

// Stylus outline: tip at (13, 13), body running up-right at 45°.
const tip = [13, 13];
const u = [Math.SQRT1_2, -Math.SQRT1_2];
const n = [Math.SQRT1_2, Math.SQRT1_2];
const at = (along, side) => [tip[0] + u[0] * along + n[0] * side, tip[1] + u[1] * along + n[1] * side];
const pen = polygon(tip, at(3, 1.5), at(10, 1.5), at(10, -1.5), at(3, -1.5));
const lifted = { x: 1.5, y: -1.5 };
const curve = blob([[5, 17], [7.5, 13.5], [10, 17], [13, 13]], { closed: false });

export default registerMorpCon(defineMorpCon({
  name: 'drawing-tablet',
  title: 'Drawing Tablet',
  category: 'hardware',
  tier: 'paid',
  tags: ['drawing tablet', 'pen tablet', 'wacom', 'design', 'draw', 'input'],
  states: ['idle', 'drawing'],
  duration: 600,
  parts: {
    cut: { role: 'mask', d: pen, fill: 1, maskWidth: 2.6, ...lifted, drawing: { x: 0, y: 0 } },
    pad: { d: rect(2.5, 7, 16, 14, 2.5), mask: 'cut' },
    stroke: { d: curve, draw: 0, drawing: { draw: 1 } },
    pen: { d: pen, ...lifted, drawing: { x: 0, y: 0 } },
  },
  transitions: {
    'idle>drawing': {
      cut: { span: 0.3, ease: 'in' },
      pen: { span: 0.3, ease: 'in' },
      stroke: { delay: 0.25, span: 0.75, ease: 'inOut' },
    },
    'drawing>idle': { stroke: { span: 0.45 }, cut: { delay: 0.3, span: 0.6, ease: 'outBack' }, pen: { delay: 0.3, span: 0.6, ease: 'outBack' } },
  },
}));
