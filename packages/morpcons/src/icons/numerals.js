/** @mc-source  Numerals: idle ↔ counting — the digits 1 2 3 hop up one after another and land, round and round. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, poly } from '../shapes.js';

const open = { closed: false };
// digits squeezed to 4 wide so three fit in a row
const sx = (cx, pts) => blob(pts.map(([x, y, k]) => (k === undefined ? [cx + (x - 12) * 0.74, y] : [cx + (x - 12) * 0.74, y, k])), open);
const two = (cx) => sx(cx, [[9.3, 9.6], [12, 7.2], [14.7, 9.4], [13.2, 12.4], [9.3, 16.8, 0], [12.2, 16.8, 0], [15, 16.8, 0]]);
const three = (cx) => sx(cx, [[9.3, 8.6], [12, 7.2], [14.4, 8.9], [12.2, 11.8], [14.8, 14.6], [12, 16.8], [9.3, 15.6]]);
const one = poly([3.6, 9.4], [5.6, 7.2], [5.6, 16.8]);

const HOP = 2.6;
const STEP = 330; // ms per digit
const CYCLE = STEP * 3 + 450;
const bump = (t, i) => {
  const u = (t % CYCLE - i * STEP) / STEP;
  return u >= 0 && u <= 1 ? -HOP * Math.sin(u * Math.PI) : 0;
};

export default registerMorpCon(defineMorpCon({
  name: 'numerals',
  title: 'Numerals',
  category: 'type',
  tier: 'free',
  tags: ['numbers', 'numerals', '123', 'digits', 'numeric', 'count'],
  states: ['idle', 'counting'],
  duration: 500,
  parts: {
    one: { d: one },
    two: { d: two(11.8) },
    three: { d: three(18.6) },
  },
  transitions: {
    'idle>counting': {
      one: { span: 0.5, hop: HOP },
      two: { delay: 0.2, span: 0.5, hop: HOP },
      three: { delay: 0.4, span: 0.5, hop: HOP },
    },
  },
  loops: {
    counting: (t) => ({ one: { y: bump(t, 0) }, two: { y: bump(t, 1) }, three: { y: bump(t, 2) } }),
  },
}));
