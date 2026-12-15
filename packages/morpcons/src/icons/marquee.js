/** @mc-source  Marquee Select: idle ↔ selecting — the pointer grabs the dashed box's corner and drags it open. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, polygon } from '../shapes.js';

const pointer = (x, y, L) => polygon([x, y], [x + L, y + L * 0.4], [x + L * 0.55, y + L * 0.55], [x + L * 0.4, y + L]);

// Dashed square box between (x0, y0) and (x1, y1): four corner Ls (arm a) and a dash of
// length m in the middle of each side. Same commands at any size.
function dashes(x0, y0, x1, y1, a, m) {
  const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
  return {
    c1: `M ${x0} ${y0 + a} L ${x0} ${y0} L ${x0 + a} ${y0}`,
    c2: `M ${x1 - a} ${y0} L ${x1} ${y0} L ${x1} ${y0 + a}`,
    c3: `M ${x1} ${y1 - a} L ${x1} ${y1} L ${x1 - a} ${y1}`,
    c4: `M ${x0 + a} ${y1} L ${x0} ${y1} L ${x0} ${y1 - a}`,
    mt: line(cx - m / 2, y0, cx + m / 2, y0),
    mr: line(x1, cy - m / 2, x1, cy + m / 2),
    mb: line(cx - m / 2, y1, cx + m / 2, y1),
    ml: line(x0, cy - m / 2, x0, cy + m / 2),
  };
}

const idle = dashes(3, 3, 12.5, 12.5, 1.75, 0);
const open = dashes(3, 3, 16, 16, 2, 1);
const parts = {};
const tm = {};
for (const k of Object.keys(idle)) {
  parts[k] = { d: idle[k], selecting: { d: open[k] } };
  tm[k] = k === 'c1' ? {} : { delay: 0.1, span: 0.8, ease: 'inOut' };
}

export default registerMorpCon(defineMorpCon({
  name: 'marquee',
  title: 'Marquee Select',
  category: 'cursors',
  tier: 'free',
  tags: ['marquee', 'select', 'rectangle', 'selection', 'box', 'drag'],
  states: ['idle', 'selecting'],
  duration: 600,
  parts: {
    ...parts,
    pointer: { d: pointer(13.5, 13.5, 6.5), selecting: { d: pointer(16.5, 16.5, 5), fill: 1 } },
  },
  transitions: {
    'idle>selecting': { ...tm, pointer: { delay: 0.1, span: 0.8, ease: 'inOut' } },
    'selecting>idle': { ...tm, pointer: { delay: 0.1, span: 0.8, ease: 'inOut' } },
  },
}));
