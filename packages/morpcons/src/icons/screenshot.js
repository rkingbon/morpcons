/** @mc-source  Screenshot: idle ↔ captured — the capture corners flash and shrink into a thumbnail in the bottom corner. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly } from '../shapes.js';

// corner brackets: [corner x, corner y, dx, dy, arm]
const corners = (x0, y0, x1, y1, ax, ay) => [
  poly([x0, y0 + ay], [x0, y0], [x0 + ax, y0]),
  poly([x1 - ax, y0], [x1, y0], [x1, y0 + ay]),
  poly([x1, y1 - ay], [x1, y1], [x1 - ax, y1]),
  poly([x0 + ax, y1], [x0, y1], [x0, y1 - ay]),
];
const IDLE = corners(3, 3, 21, 21, 4.5, 4.5);
const SHOT = corners(11, 12, 21, 20, 5, 4);
const shrink = { span: 0.75, ease: 'inOut', flash: 0, pop: 0 };
const parts = {};
IDLE.forEach((d, i) => { parts[`k${i}`] = { d, captured: { d: SHOT[i] } }; });

export default registerMorpCon(defineMorpCon({
  name: 'screenshot',
  title: 'Screenshot',
  category: 'camera',
  tier: 'free',
  tags: ['screenshot', 'capture', 'screen', 'grab'],
  states: ['idle', 'captured'],
  duration: 700,
  parts: {
    flash: { d: 'M 4 4 L 20 4 L 20 20 L 4 20 Z', fill: 1, opacity: 0, captured: { d: 'M 12 13 L 20 13 L 20 19 L 12 19 Z' } },
    h: { d: line(9, 12, 15, 12), origin: [12, 12], captured: { opacity: 0, scale: 0 } },
    v: { d: line(12, 9, 12, 15), origin: [12, 12], captured: { opacity: 0, scale: 0 } },
    ...parts,
    pic: { d: poly([12.5, 18.5], [15, 15.5], [17, 17.5], [18, 16.5], [19.5, 18]), draw: 0, captured: { draw: 1 } },
  },
  timing: {
    flash: { span: 1, flash: 0.35, ease: 'out' },
    h: { span: 0.35 }, v: { span: 0.35 },
    k0: { delay: 0.2, ...shrink }, k1: { delay: 0.2, ...shrink }, k2: { delay: 0.2, ...shrink }, k3: { delay: 0.2, ...shrink },
    pic: { delay: 0.7, span: 0.3, ease: 'out' },
  },
  transitions: { 'captured>idle': { flash: { flash: 0 }, pic: { delay: 0, span: 0.25 }, h: { delay: 0.6, span: 0.4 }, v: { delay: 0.6, span: 0.4 }, k0: { delay: 0, span: 0.7 }, k1: { delay: 0, span: 0.7 }, k2: { delay: 0, span: 0.7 }, k3: { delay: 0, span: 0.7 } } },
}));
