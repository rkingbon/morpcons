/** @mc-source  Avatar: empty → set — the dashed placeholder closes into a ring as the plus becomes a head and shoulders. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, circle, line } from '../shapes.js';

const N = 8;
const dashes = {};
for (let i = 0; i < N; i++) {
  const a = -90 + (i * 360) / N;
  dashes[`d${i}`] = { d: arc(12, 12, 9, a + 9, a + 36), set: { d: arc(12, 12, 9, a, a + 45) } };
}
const gone = { opacity: 0, scale: 0.4, rotate: 90 };

export default registerMorpCon(defineMorpCon({
  name: 'avatar',
  title: 'Avatar',
  category: 'identity',
  tier: 'free',
  tags: ['avatar', 'profile picture', 'photo', 'user', 'account', 'upload'],
  states: ['empty', 'set'],
  duration: 560,
  parts: {
    ...dashes,
    plusV: { d: line(12, 8.5, 12, 15.5), set: gone },
    plusH: { d: line(8.5, 12, 15.5, 12), set: gone },
    head: { d: circle(12, 10, 3), origin: [12, 10], opacity: 0, scale: 0.4, set: { opacity: 1, scale: 1 } },
    body: { d: 'M 7.5 19.8 L 7.5 19 A 2 2 0 0 1 9.5 17 L 14.5 17 A 2 2 0 0 1 16.5 19 L 16.5 19.8', draw: 0, set: { draw: 1 } },
  },
  transitions: {
    'empty>set': {
      plusV: { span: 0.45, ease: 'in' },
      plusH: { span: 0.45, ease: 'in' },
      ...Object.fromEntries(Object.keys(dashes).map((k, i) => [k, { delay: i * 0.03, span: 0.7 }])),
      head: { delay: 0.35, span: 0.65, ease: 'outBack' },
      body: { delay: 0.45, span: 0.55, ease: 'out' },
    },
    'set>empty': {
      head: { span: 0.4 },
      body: { span: 0.4 },
      ...Object.fromEntries(Object.keys(dashes).map((k, i) => [k, { delay: 0.1 + i * 0.03, span: 0.65 }])),
      plusV: { delay: 0.35, span: 0.65, ease: 'outBack' },
      plusH: { delay: 0.4, span: 0.6, ease: 'outBack' },
    },
  },
}));
