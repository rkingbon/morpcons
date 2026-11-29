/** @mc-source  Bar bounce: a short segment ping-pongs along a track, squashing against each end. */
import { defineLoader, registerLoader } from '../loader.js';
import { line } from '../shapes.js';

const X0 = 3;
const X1 = 21;
const L = 6; // resting length
const PUSH = 2.6; // how far the centre overshoots into a wall (= squash depth)

export default registerLoader(defineLoader({
  name: 'bar-bounce',
  title: 'Bouncing bar',
  category: 'bars',
  tier: 'paid',
  tags: ['bounce', 'ping-pong', 'progress', 'bar', 'squash', 'loading'],
  duration: 1400,
  still: 0.12,
  parts: {
    track: { d: line(X0, 12, X1, 12), opacity: 0.2 },
    seg: { d: line(X0, 12, X0 + L, 12) },
  },
  frame(p) {
    // Mostly linear travel (a ball between walls) blended with a touch of
    // sine so it does not feel mechanical. The centre travels past where the
    // segment would touch the wall; clamping both ends there squashes it.
    const tri = 1 - Math.abs(2 * p - 1); // 0 → 1 → 0
    const sine = 0.5 - 0.5 * Math.cos(Math.PI * tri);
    const u = 0.7 * tri + 0.3 * sine;
    const lo = X0 + L / 2 - PUSH;
    const hi = X1 - L / 2 + PUSH;
    const c = lo + (hi - lo) * u;
    const a = Math.max(X0, c - L / 2);
    const b = Math.min(X1, c + L / 2);
    return { seg: { d: line(a, 12, b, 12) } };
  },
}));
