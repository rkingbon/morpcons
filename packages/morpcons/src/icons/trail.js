/** @mc-source  Trail: hidden ↔ marked — faint footstep dots stretch into a dashed path that draws up to a marker post. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, polygon } from '../shapes.js';

// Winding path: cubic Bézier from the bottom left up to the foot of the post.
const P = [[4.5, 21], [16.5, 19.5], [3.5, 13.5], [13.5, 11.5]];
const bez = (s) => {
  const u = 1 - s;
  const k = [u * u * u, 3 * u * u * s, 3 * u * s * s, s * s * s];
  return [0, 1].map((j) => k.reduce((a, w, i) => a + w * P[i][j], 0));
};
const N = 5;
const at = (i) => 0.05 + (i * 0.9) / (N - 1);
const dash = (s, len) => {
  const [x1, y1] = bez(Math.max(0, s - len));
  const [x2, y2] = bez(Math.min(1, s + len));
  return line(x1, y1, x2, y2);
};

export default registerMorpCon(defineMorpCon({
  name: 'trail',
  title: 'Trail',
  category: 'outdoors',
  tier: 'paid',
  tags: ['trail', 'path', 'hike', 'track', 'route'],
  states: ['hidden', 'marked'],
  duration: 640,
  parts: {
    ...Object.fromEntries(Array.from({ length: N }, (_, i) => [`d${i}`, {
      d: dash(at(i), 0), opacity: 0.55, marked: { d: dash(at(i), 0.035), opacity: 1 },
    }])),
    post: { d: line(17.5, 13.5, 17.5, 3.5), draw: 0, marked: { draw: 1 } },
    sign: {
      d: polygon([17.5, 3.5], [20.5, 3.5], [22, 5.25], [20.5, 7], [17.5, 7]),
      origin: [17.5, 5.25], scale: 0, marked: { scale: 1 },
    },
  },
  transitions: {
    'hidden>marked': {
      ...Object.fromEntries(Array.from({ length: N }, (_, i) => [`d${i}`, { delay: i * 0.08, span: 0.4, ease: 'out' }])),
      post: { delay: 0.4, span: 0.35, ease: 'out' },
      sign: { delay: 0.65, span: 0.35, ease: 'outBack' },
    },
    'marked>hidden': {
      sign: { span: 0.3 },
      post: { delay: 0.15, span: 0.4 },
      ...Object.fromEntries(Array.from({ length: N }, (_, i) => [`d${i}`, { delay: 0.3 + (N - 1 - i) * 0.06, span: 0.45 }])),
    },
  },
}));
