/** @mc-source  Dots swap: two dots trade places along an arc — one over, one under — then rest. */
import { defineLoader, registerLoader } from '../loader.js';
import { circle } from '../shapes.js';

const RX = 5.5;
const RY = 4.5;
const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const clamp = (t) => Math.max(0, Math.min(1, t));

// Two half-turns per cycle, each: move for 0.36, rest for 0.14.
function turn(p) {
  const h = p < 0.5 ? 0 : 1;
  const s = (p - h * 0.5) / 0.5;
  return (h + ease(clamp(s / 0.72))) * Math.PI;
}

const at = (a) => [12 + RX * Math.cos(a), 12 + RY * Math.sin(a)];

export default registerLoader(defineLoader({
  name: 'dots-swap',
  title: 'Swapping dots',
  category: 'dots',
  tier: 'paid',
  tags: ['dots', 'swap', 'exchange', 'switch', 'shuffle', 'loading'],
  duration: 1700,
  still: 0.14,
  parts: {
    a: { d: circle(6.5, 12, 1.9), fill: 1 },
    b: { d: circle(17.5, 12, 1.9), fill: 1, opacity: 0.45 },
  },
  frame(p) {
    const t = turn(p);
    const [ax, ay] = at(Math.PI + t);
    const [bx, by] = at(t);
    return { a: { d: circle(ax, ay, 1.9) }, b: { d: circle(bx, by, 1.9) } };
  },
}));
