/** @mc-source  Star → Starred — fills with a pop and a small burst. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, polar, polygon } from '../shapes.js';

const C = [12, 12.8];
const pts = [];
for (let i = 0; i < 10; i++) pts.push(polar(C[0], C[1], i % 2 ? 4.3 : 9.6, -90 + i * 36));
const star = polygon(...pts);

// five burst strokes between the points, only visible while starring
const burst = {};
for (let i = 0; i < 5; i++) {
  const a = -54 + i * 72;
  const [x1, y1] = polar(C[0], C[1], 6.5, a);
  const [x2, y2] = polar(C[0], C[1], 7.5, a);
  const [x3, y3] = polar(C[0], C[1], 9, a);
  const [x4, y4] = polar(C[0], C[1], 11, a);
  burst[`b${i}`] = { d: line(x1, y1, x2, y2), opacity: 0, starred: { d: line(x3, y3, x4, y4) } };
}

export default registerMorpCon(defineMorpCon({
  name: 'star',
  title: 'Star',
  category: 'community',
  tier: 'free',
  tags: ['star', 'favorite', 'rate', 'rating', 'starred', 'bookmark', 'like'],
  states: ['idle', 'starred'],
  duration: 540,
  parts: {
    star: { d: star, origin: C, starred: { fill: 1 } },
    ...burst,
  },
  transitions: {
    'idle>starred': {
      star: { pop: 0.22, ease: 'out', wiggle: 8 },
      ...Object.fromEntries(Object.keys(burst).map((k) => [k, { delay: 0.15, span: 0.85, flash: 1, ease: 'out' }])),
    },
    'starred>idle': { star: { span: 0.6 } },
  },
}));
