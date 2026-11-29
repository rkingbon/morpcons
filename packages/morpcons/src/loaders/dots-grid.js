/** @mc-source  Dots grid: a 3×3 grid of dots pulsing in a diagonal wave. */
import { defineLoader, registerLoader } from '../loader.js';
import { circle } from '../shapes.js';

const cells = [];
for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) cells.push([6 + c * 6, 6 + r * 6, r + c]);
const pulse = (q, w) => (q < w ? 0.5 - 0.5 * Math.cos((q / w) * 2 * Math.PI) : 0);

export default registerLoader(defineLoader({
  name: 'dots-grid',
  title: 'Dot grid',
  category: 'dots',
  tier: 'paid',
  tags: ['dots', 'grid', 'matrix', 'wave', 'diagonal', 'loading'],
  duration: 1400,
  still: 0.3,
  parts: Object.fromEntries(cells.map(([x, y], i) => [`d${i}`, { d: circle(x, y, 0.8), fill: 1 }])),
  frame(p) {
    const out = {};
    cells.forEach(([x, y, diag], i) => {
      // Diagonal index 0–4 staggers the pulse from the top-left to the bottom-right corner.
      const w = pulse((p - diag * 0.1 + 1) % 1, 0.5);
      out[`d${i}`] = { d: circle(x, y, 0.7 + 1.0 * w), opacity: 0.3 + 0.7 * w };
    });
    return out;
  },
}));
