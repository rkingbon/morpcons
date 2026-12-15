/** @mc-source  Object Detection: idle ↔ detected — loose corner brackets snap tight around the object and a label tab pops on top. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, rect } from '../shapes.js';

// corner bracket with its corner at (x, y), arms pointing inward (sx, sy = ±1)
const corner = (x, y, sx, sy, len = 3.5, r = 1.5) => {
  const sweep = sx * sy > 0 ? 1 : 0;
  return `M ${x} ${y + sy * len} L ${x} ${y + sy * r} A ${r} ${r} 0 0 ${sweep} ${x + sx * r} ${y} L ${x + sx * len} ${y}`;
};
const loose = { x0: 3, y0: 3, x1: 21, y1: 21 };
const tight = { x0: 6, y0: 8, x1: 18, y1: 20 };
const C = (b, k) => ({
  tl: corner(b.x0, b.y0, 1, 1), tr: corner(b.x1, b.y0, -1, 1),
  br: corner(b.x1, b.y1, -1, -1), bl: corner(b.x0, b.y1, 1, -1),
})[k];

const parts = {};
for (const k of ['tl', 'tr', 'br', 'bl']) parts[k] = { d: C(loose, k), detected: { d: C(tight, k) } };

export default registerMorpCon(defineMorpCon({
  name: 'bounding-box',
  title: 'Object Detection',
  category: 'ai',
  tier: 'paid',
  tags: ['detect', 'object', 'bounding box', 'recognition', 'vision', 'frame'],
  states: ['idle', 'detected'],
  duration: 520,
  parts: {
    ...parts,
    obj: { d: circle(12, 14, 3), origin: [12, 14] },
    tab: { d: rect(6, 3, 6.5, 2.5, 1), origin: [6, 5.5], fill: 1, scale: 0, opacity: 0, detected: { scale: 1, opacity: 1 } },
  },
  timing: {
    tl: { span: 0.6, ease: 'outBack' }, tr: { delay: 0.04, span: 0.6, ease: 'outBack' },
    br: { delay: 0.08, span: 0.6, ease: 'outBack' }, bl: { delay: 0.12, span: 0.6, ease: 'outBack' },
  },
  transitions: {
    'idle>detected': { tab: { delay: 0.5, span: 0.5, ease: 'outBack' }, obj: { delay: 0.35, span: 0.65, pop: 0.12 } },
    'detected>idle': {
      tab: { span: 0.35 },
      tl: { delay: 0.2, span: 0.7 }, tr: { delay: 0.22, span: 0.7 }, br: { delay: 0.24, span: 0.7 }, bl: { delay: 0.26, span: 0.7 },
    },
  },
}));
