/** @mc-source  Worm: idle ↔ wriggling — the segmented body bunches into an arch and stretches out again like an inchworm. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, circle } from '../shapes.js';

// Capsule outline around a centreline of 6 points (tail → head): 14 points either way.
const HALF = 2.3;
function capsule(c) {
  const n = c.length;
  const tan = (i) => {
    const a = c[Math.max(0, i - 1)], b = c[Math.min(n - 1, i + 1)];
    const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    return [(b[0] - a[0]) / l, (b[1] - a[1]) / l];
  };
  const top = c.map(([x, y], i) => { const [tx, ty] = tan(i); return [x + ty * HALF, y - tx * HALF]; });
  const bot = c.map(([x, y], i) => { const [tx, ty] = tan(i); return [x - ty * HALF, y + tx * HALF]; });
  const [t0x, t0y] = tan(0), [t1x, t1y] = tan(n - 1);
  const tail = [c[0][0] - t0x * HALF, c[0][1] - t0y * HALF];
  const head = [c[n - 1][0] + t1x * HALF, c[n - 1][1] + t1y * HALF];
  return [...top, head, ...bot.reverse(), tail];
}
const flat = [[4.4, 15.4], [7.6, 13.8], [10.8, 15.6], [14, 13.8], [17.2, 15.6], [19.4, 14]];
const arch = [[4, 17.2], [6.6, 17.2], [9, 11.6], [13, 8.6], [16.4, 11.4], [18, 17.2]];

export default registerMorpCon(defineMorpCon({
  name: 'worm',
  title: 'Worm',
  category: 'creatures',
  tier: 'paid',
  tags: ['worm', 'earthworm', 'soil', 'garden', 'bait'],
  states: ['idle', 'wriggling'],
  duration: 560,
  parts: {
    body: { d: blob(capsule(flat)), wriggling: { d: blob(capsule(arch)) } },
    eye: { d: circle(18.6, 13.4, 0.7), fill: 1, wriggling: { d: circle(17.4, 11.2, 0.7) } },
  },
  transitions: {
    'idle>wriggling': {
      body: { span: 0.8, ease: 'outBack' },
      eye: { span: 0.8, ease: 'outBack' },
    },
    'wriggling>idle': {
      body: { span: 0.8, ease: 'inOut' },
      eye: { span: 0.8, ease: 'inOut' },
    },
  },
  loops: {
    wriggling: (t) => {
      const k = Math.sin(t / 240);
      return { body: { scale: 1 + k * 0.03, x: k * 0.6 }, eye: { x: k * 0.6 } };
    },
  },
}));
