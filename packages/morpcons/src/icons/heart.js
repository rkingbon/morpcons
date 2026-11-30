/** @mc-source  Like — fills with a pop and a small burst. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, polar } from '../shapes.js';

const heart =
  'M 12 20 C 12 20 3 14.6 3 8.6 C 3 5.6 5.4 3.6 8 3.6 C 9.8 3.6 11.2 4.6 12 6 C 12.8 4.6 14.2 3.6 16 3.6 C 18.6 3.6 21 5.6 21 8.6 C 21 14.6 12 20 12 20 Z';

// six burst strokes that only appear while liking
const burst = {};
for (let i = 0; i < 6; i++) {
  const a = -90 + i * 60;
  const [x1, y1] = polar(12, 12, 9.5, a);
  const [x2, y2] = polar(12, 12, 10.5, a);
  const [x3, y3] = polar(12, 12, 11.5, a);
  const [x4, y4] = polar(12, 12, 13.5, a);
  burst[`b${i}`] = { d: line(x1, y1, x2, y2), opacity: 0, liked: { d: line(x3, y3, x4, y4) } };
}

export default registerMorpCon(defineMorpCon({
  name: 'heart',
  title: 'Like',
  category: 'community',
  tier: 'free',
  tags: ['heart', 'like', 'love', 'favorite', 'wishlist', 'save'],
  states: ['idle', 'liked'],
  duration: 520,
  parts: {
    heart: { d: heart, liked: { fill: 1 } },
    ...burst,
  },
  transitions: {
    'idle>liked': {
      heart: { pop: 0.22, ease: 'out' },
      ...Object.fromEntries(Object.keys(burst).map((k) => [k, { delay: 0.15, span: 0.85, flash: 1, ease: 'out' }])),
    },
    'liked>idle': { heart: { span: 0.6 } },
  },
}));
