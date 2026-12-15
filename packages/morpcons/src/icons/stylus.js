/** @mc-source  Stylus: idle ↔ writing — the pen tilts down until its tip touches the page and a stroke draws out behind it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, polygon } from '../shapes.js';

// Pen outline from its tip (tx, ty), pointing up-right at `deg` above horizontal.
function pen(tx, ty, deg) {
  const a = (deg * Math.PI) / 180;
  const u = [Math.cos(a), -Math.sin(a)];
  const n = [Math.sin(a), Math.cos(a)];
  const at = (d, w) => [tx + u[0] * d + n[0] * w, ty + u[1] * d + n[1] * w];
  return polygon([tx, ty], at(4.5, 2), at(15, 2), at(15, -2), at(4.5, -2));
}

const stroke = blob([[3, 20, 1], [5.5, 18.5], [7.5, 20.5], [10, 19.5, 1]], { closed: false });

export default registerMorpCon(defineMorpCon({
  name: 'stylus',
  title: 'Stylus',
  category: 'hardware',
  tier: 'paid',
  tags: ['stylus', 'pen', 'apple pencil', 'draw', 'tablet', 'write'],
  states: ['idle', 'writing'],
  duration: 600,
  parts: {
    pen: { d: pen(5.5, 15, 50), writing: { d: pen(10, 19.5, 42) } },
    line: { d: stroke, draw: 0, writing: { draw: 1 } },
  },
  transitions: {
    'idle>writing': { pen: { span: 0.55, ease: 'inOut' }, line: { delay: 0.45, span: 0.55, ease: 'out' } },
    'writing>idle': { line: { span: 0.4 }, pen: { delay: 0.2, span: 0.8, ease: 'outBack' } },
  },
}));
