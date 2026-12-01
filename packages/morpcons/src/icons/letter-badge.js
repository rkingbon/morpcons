/** @mc-source  Letter Badge: A ↔ B — the A's strokes fold into the B's stem and bowls, split-flap style. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, circle, line } from '../shapes.js';

const open = { closed: false };
// five points along a straight stroke, so it can bend into a bowl
const straight = (x1, y1, x2, y2) => [0, 0.25, 0.5, 0.75, 1].map((t, i) => [x1 + (x2 - x1) * t, y1 + (y2 - y1) * t, i === 0 || i === 4 ? 0 : 1]);
// a B bowl from the stem at y1 to the stem at y2, reaching out to xr
const bowl = (y1, y2, xr) => [[9, y1, 0], [xr - 2.4, y1], [xr, (y1 + y2) / 2], [xr - 2.4, y2], [9, y2, 0]];

export default registerMorpCon(defineMorpCon({
  name: 'letter-badge',
  title: 'Letter Badge',
  category: 'type',
  tier: 'paid',
  tags: ['letter badge', 'option', 'choice', 'a b', 'circle letter', 'label'],
  states: ['a', 'b'],
  duration: 520,
  parts: {
    ring: { d: circle(12, 12, 9) },
    stem: { d: line(8, 16.8, 12, 7.2), b: { d: line(9, 16.8, 9, 7.2) } },
    leg: { d: blob(straight(12, 7.2, 16, 16.8), open), b: { d: blob(bowl(11.8, 16.8, 15.4), open) } },
    bar: { d: blob(straight(9.6, 13.4, 14.4, 13.4), open), b: { d: blob(bowl(7.2, 11.8, 14.6), open) } },
  },
  timing: {
    stem: { span: 0.8 },
    leg: { delay: 0.1, span: 0.9 },
    bar: { delay: 0.05, span: 0.9 },
  },
  transitions: {
    'a>b': { ring: { span: 0.6, pop: 0.06 } },
    'b>a': { ring: { span: 0.6, pop: 0.06 } },
  },
}));
