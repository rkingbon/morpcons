/** @mc-source  Signpost: idle ↔ pointing — the lower arrow board swings round the post to point the opposite way. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, polygon } from '../shapes.js';

// Arrow board: back edge, shoulder, tip, shoulder, back edge. Right: back 4.5 → tip 20; left mirrored.
const board = (y0, y1, dir) => {
  const [back, shoulder, tip] = dir > 0 ? [4.5, 15.5, 19.5] : [19.5, 8.5, 4.5];
  const ym = (y0 + y1) / 2;
  return polygon([back, y0], [shoulder, y0], [tip, ym], [shoulder, y1], [back, y1]);
};

export default registerMorpCon(defineMorpCon({
  name: 'signpost',
  title: 'Signpost',
  category: 'outdoors',
  tier: 'paid',
  tags: ['signpost', 'direction', 'trail', 'sign', 'way'],
  states: ['idle', 'pointing'],
  duration: 600,
  parts: {
    post: { d: line(12, 9, 12, 12) },
    foot: { d: line(12, 17.5, 12, 21.5) },
    top: { d: board(3.5, 9, 1) },
    low: { d: board(12, 17.5, 1), pointing: { d: board(12, 17.5, -1) } },
  },
  transitions: {
    'idle>pointing': {
      low: { span: 0.8, ease: 'outBack' },
      top: { span: 0.3, ease: 'out', wiggle: 0.3 },
    },
    'pointing>idle': {
      low: { span: 0.8, ease: 'outBack' },
    },
  },
}));
