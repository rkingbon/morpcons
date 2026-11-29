/** @mc-source  Dots chase: four dots hop corner to corner around a square, the leader pulling the rest. */
import { defineLoader, registerLoader } from '../loader.js';
import { circle } from '../shapes.js';

const LO = 6;
const HI = 18;
const corners = [[LO, LO], [HI, LO], [HI, HI], [LO, HI]];
// Hop start per dot. A dot never starts more than 0.1 after the dot it is hopping
// towards, so the corner is always cleared in time (no overlaps).
const LAG = [0, 0.1, 0.2, 0.1];
const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const clamp = (t) => Math.max(0, Math.min(1, t));

// Position after `s` corner steps (s may be fractional) starting from corner `c`.
function along(c, s) {
  const k = Math.floor(s);
  const f = s - k;
  const [x0, y0] = corners[(c + k) % 4];
  const [x1, y1] = corners[(c + k + 1) % 4];
  return [x0 + (x1 - x0) * f, y0 + (y1 - y0) * f];
}

export default registerLoader(defineLoader({
  name: 'dots-chase',
  title: 'Chasing dots',
  category: 'dots',
  tier: 'paid',
  tags: ['dots', 'chase', 'square', 'corners', 'follow', 'loading'],
  duration: 2400,
  still: 0.06,
  parts: Object.fromEntries(corners.map(([x, y], i) => [`d${i}`, { d: circle(x, y, 1.6), fill: 1 }])),
  frame(p) {
    // Four hops per cycle. In each hop the leader (dot 0) moves first; the rest follow in a ripple.
    const hop = Math.floor(p * 4);
    const s = p * 4 - hop;
    const out = {};
    corners.forEach((_, i) => {
      const step = hop + ease(clamp((s - LAG[i]) / 0.55));
      const [x, y] = along(i, step);
      out[`d${i}`] = { d: circle(x, y, 1.5), opacity: [1, 0.6, 0.35, 0.6][i] };
    });
    return out;
  },
}));
