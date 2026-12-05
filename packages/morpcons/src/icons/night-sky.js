/** @mc-source  Night Sky: clear ↔ starry — stars blink in one after another across the rounded window beside the moon. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { rect, sparkle } from '../shapes.js';

const f = (n) => Math.round(n * 1000) / 1000;
const moon = (cx, cy, R) =>
  `M ${f(cx)} ${f(cy - R)} A ${f(R * 2 / 3)} ${f(R * 2 / 3)} 0 0 0 ${f(cx + R)} ${f(cy)} A ${f(R)} ${f(R)} 0 1 1 ${f(cx)} ${f(cy - R)} Z`;
const S = [[16.5, 8, 2.4], [15.5, 16, 1.7], [8, 16.5, 1.5]];
const stars = {};
S.forEach(([x, y, R], i) => {
  stars[`s${i}`] = { d: sparkle(x, y, 0.3, 0.15), opacity: 0, starry: { d: sparkle(x, y, R, R * 0.3), opacity: 1 } };
});
const sk = Object.keys(stars);

export default registerMorpCon(defineMorpCon({
  name: 'night-sky',
  title: 'Night Sky',
  category: 'sky',
  tier: 'paid',
  tags: ['night', 'stars', 'sky', 'starry', 'evening'],
  states: ['clear', 'starry'],
  duration: 650,
  parts: {
    frame: { d: rect(3, 3, 18, 18, 3.5) },
    moon: { d: moon(11, 12, 4.5), starry: { d: moon(9, 9.5, 3.5) } },
    ...stars,
  },
  transitions: {
    'clear>starry': { moon: { span: 0.6 }, ...Object.fromEntries(sk.map((k, i) => [k, { delay: 0.3 + i * 0.12, span: 0.45, ease: 'outBack' }])) },
    'starry>clear': { ...Object.fromEntries(sk.map((k, i) => [k, { delay: i * 0.06, span: 0.4 }])), moon: { delay: 0.3, span: 0.7 } },
  },
  loops: {
    starry: (t) => Object.fromEntries(sk.map((k, i) => [k, { opacity: 0.75 + 0.25 * Math.cos(t / 300 + i * 2.1) }])),
  },
}));
