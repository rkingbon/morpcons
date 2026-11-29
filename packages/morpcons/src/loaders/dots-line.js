/** @mc-source  Dots line: dots ride a conveyor line, stepping right, fading in on the left and out on the right. */
import { defineLoader, registerLoader } from '../loader.js';
import { circle, line } from '../shapes.js';

const N = 3;
const X0 = 3;
const X1 = 21;
const Y = 12;
const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

// The belt advances one dot spacing per step, with a short rest between steps.
function belt(p) {
  const k = Math.floor(p * N);
  const s = p * N - k;
  return (k + ease(Math.min(1, s / 0.7))) / N;
}

export default registerLoader(defineLoader({
  name: 'dots-line',
  title: 'Dot conveyor',
  category: 'dots',
  tier: 'paid',
  tags: ['dots', 'line', 'conveyor', 'queue', 'progress', 'stream', 'loading'],
  duration: 1800,
  still: 0.2,
  parts: {
    track: { d: line(X0, Y + 4, X1, Y + 4), opacity: 0.2 },
    ...Object.fromEntries(Array.from({ length: N }, (_, i) => [`d${i}`, { d: circle(12, Y, 1), fill: 1 }])),
  },
  frame(p) {
    const b = belt(p);
    const out = {};
    for (let i = 0; i < N; i++) {
      const u = (b + (i + 0.5) / N) % 1;
      const v = Math.sin(Math.PI * u); // 0 at both ends, 1 in the middle
      out[`d${i}`] = { d: circle(X0 + (X1 - X0) * u, Y, 0.5 + 1.2 * v), opacity: Math.max(0, Math.min(1, v * 1.9 - 0.2)) };
    }
    return out;
  },
}));
