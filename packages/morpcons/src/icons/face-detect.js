/** @mc-source  Face Detect: idle ↔ detected — faint corner marks reach out and snap shut into a square around the portrait. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, poly } from '../shapes.js';

// Each corner: arm → corner → arm. Idle = short faint brackets, detected = arms meet into a full square.
const corner = (cx, cy, sx, sy, arm) => poly([cx, cy + sy * arm], [cx, cy], [cx + sx * arm, cy]);
const C = [
  ['tl', 3.5, 3.5, 1, 1],
  ['tr', 20.5, 3.5, -1, 1],
  ['br', 20.5, 20.5, -1, -1],
  ['bl', 3.5, 20.5, 1, -1],
];
const corners = Object.fromEntries(C.map(([k, x, y, sx, sy]) => [k, {
  d: corner(x, y, sx, sy, 3),
  opacity: 0.4,
  detected: { d: corner(x + sx * 1, y + sy * 1, sx, sy, 7), opacity: 1 },
}]));

export default registerMorpCon(defineMorpCon({
  name: 'face-detect',
  title: 'Face Detect',
  category: 'camera',
  tier: 'paid',
  tags: ['face', 'detect', 'recognition', 'portrait'],
  states: ['idle', 'detected'],
  duration: 520,
  parts: {
    ...corners,
    head: { d: circle(12, 10, 3), origin: [12, 13] },
    shoulders: { d: 'M 7 18.5 Q 7 15 12 15 Q 17 15 17 18.5', origin: [12, 13] },
  },
  timing: Object.fromEntries(C.map(([k]) => [k, { ease: 'outBack' }])),
  transitions: {
    'idle>detected': { head: { pop: 0.08 }, shoulders: { pop: 0.08 } },
  },
}));
