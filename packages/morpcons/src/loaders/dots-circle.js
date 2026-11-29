/** @mc-source  Dots circle: eight dots in a ring; a swell travels round, leaving a shrinking tail. */
import { defineLoader, registerLoader } from '../loader.js';
import { circle, polar } from '../shapes.js';

const N = 8;
const R = 7.5;
const pos = Array.from({ length: N }, (_, i) => polar(12, 12, R, -90 + (i * 360) / N));

// d = how far (in dots) the leader has passed this dot, in [0, N).
// Just before the leader arrives the dot swells up; afterwards it decays slowly.
function weight(d) {
  if (d >= N - 1) {
    const t = d - (N - 1);
    return t * t * (3 - 2 * t);
  }
  const t = 1 - d / (N - 1);
  return t * t;
}

export default registerLoader(defineLoader({
  name: 'dots-circle',
  title: 'Dot circle',
  category: 'dots',
  tier: 'paid',
  tags: ['dots', 'circle', 'spinner', 'ring', 'ios', 'loading', 'wait'],
  duration: 1000,
  still: 0.3,
  parts: Object.fromEntries(pos.map(([x, y], i) => [`d${i}`, { d: circle(x, y, 0.6), fill: 1 }])),
  frame(p) {
    const lead = p * N;
    const out = {};
    pos.forEach(([x, y], i) => {
      const w = weight((((lead - i) % N) + N) % N);
      out[`d${i}`] = { d: circle(x, y, 0.45 + 1.15 * w), opacity: 0.25 + 0.75 * w };
    });
    return out;
  },
}));
