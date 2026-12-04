/** @mc-source  Sunflower: down ↔ facing-sun — the drooped head swings up on its stem, faces upright toward a small sun and the petal ring opens. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, circle } from '../shapes.js';

const rad = (d) => (d * Math.PI) / 180;
// The same head in both states: a petal ring laid out around the origin, squashed by `sy`, rotated and placed.
const view = (cx, cy, sy, rot) => ([x, y, ...k]) => {
  const c = Math.cos(rad(rot)), s = Math.sin(rad(rot));
  const yy = y * sy;
  return [cx + x * c - yy * s, cy + x * s + yy * c, ...k];
};
const petals = (out, notch) => Array.from({ length: 16 }, (_, i) => {
  const a = rad(-90 + i * 22.5);
  const r = i % 2 === 0 ? out : notch;
  return [r * Math.cos(a), r * Math.sin(a), i % 2 === 0 ? 1 : 0];
});
const UP = view(10.5, 9, 1, 0);
const DOWN = view(16.8, 14.5, 0.85, 40);
const stem = (pts) => blob(pts, { closed: false });
const centre = (v) => v([0, 0]).slice(0, 2);

export default registerMorpCon(defineMorpCon({
  name: 'sunflower',
  title: 'Sunflower',
  category: 'outdoors',
  tier: 'paid',
  tags: ['sunflower', 'flower', 'summer', 'garden', 'bloom'],
  states: ['down', 'facing-sun'],
  duration: 650,
  parts: {
    stem: {
      d: stem([[9.5, 21.5], [9.5, 17.5], [10.2, 13.5], [12, 11.5], [13.4, 11.2]]),
      'facing-sun': { d: stem([[9.5, 21.5], [9.5, 19], [9.7, 17], [10, 15.6], [10.5, 14.4]]) },
    },
    leaf: { d: blob([[9.5, 19.5, 0], [7.4, 17.4], [4.5, 17.4, 0], [6.4, 19.6]]) },
    head: { d: blob(petals(5.2, 3.8).map(DOWN)), 'facing-sun': { d: blob(petals(5.4, 3.8).map(UP)) } },
    disk: { d: circle(...centre(DOWN), 1.2), fill: 1, 'facing-sun': { d: circle(...centre(UP), 1.2) } },
    sun: { d: circle(19.5, 4.5, 1.7), origin: [19.5, 4.5], y: 3, opacity: 0, 'facing-sun': { y: 0, opacity: 1 } },
  },
  transitions: {
    'down>facing-sun': {
      sun: { delay: 0.3, span: 0.5, ease: 'out' },
      stem: { span: 0.8, ease: 'outBack' },
      head: { span: 0.8, ease: 'outBack' },
      disk: { span: 0.8, ease: 'outBack' },
    },
    'facing-sun>down': {
      stem: { span: 0.8, ease: 'inOut' },
      head: { span: 0.8, ease: 'inOut' },
      disk: { span: 0.8, ease: 'inOut' },
      sun: { span: 0.45, ease: 'in' },
    },
  },
}));
