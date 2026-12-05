/** @mc-source  Shooting Star: idle ↔ streaking — the star darts up to the right with a little spin while three tail lines draw out behind it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, polar, polygon } from '../shapes.js';

const star = (cx, cy, R, rot) => polygon(...Array.from({ length: 10 }, (_, i) => polar(cx, cy, i % 2 ? R * 0.45 : R, -90 + rot + i * 36)));
// tails run from behind the star down-left (drawn from the star outward)
const T = [[11, 9.2, 5.5, 14.7], [12.3, 12.3, 4.5, 20], [14.8, 13, 9.3, 18.5]];
const tails = {};
T.forEach(([x1, y1, x2, y2], i) => { tails[`t${i}`] = { d: line(x1, y1, x2, y2), draw: 0, streaking: { draw: 1 } }; });
const tk = Object.keys(tails);

export default registerMorpCon(defineMorpCon({
  name: 'shooting-star',
  title: 'Shooting Star',
  category: 'sky',
  tier: 'paid',
  tags: ['shooting', 'star', 'meteor', 'wish', 'night'],
  states: ['idle', 'streaking'],
  duration: 600,
  parts: {
    star: { d: star(12, 12.5, 8.5, 0), streaking: { d: star(16, 8, 5.8, 36) } },
    ...tails,
  },
  transitions: {
    'idle>streaking': { star: { span: 0.65, ease: 'out' }, ...Object.fromEntries(tk.map((k, i) => [k, { delay: 0.2 + i * 0.08, span: 0.6, ease: 'out' }])) },
    'streaking>idle': { ...Object.fromEntries(tk.map((k) => [k, { span: 0.4 }])), star: { delay: 0.2, span: 0.8, ease: 'outBack' } },
  },
}));
