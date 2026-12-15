/** @mc-source  Earbuds: in-case ↔ out — both buds rise out of the charging case and tilt apart. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, rect } from '../shapes.js';

// One bud: a round head leaning inward over a straight stem, rotated by `deg` around the
// stem foot (fx, fy). Built as path numbers (not transforms) so the case mask stays put.
function bud(side, fx, fy, deg) {
  const a = (deg * Math.PI) / 180;
  const rot = ([x, y]) => [fx + x * Math.cos(a) - y * Math.sin(a), fy + x * Math.sin(a) + y * Math.cos(a)];
  const [hx, hy] = rot([1.5 * side, -6]);
  const [tx, ty] = rot([0, -4.5]);
  return `${circle(hx, hy, 2.25)} ${line(tx, ty, fx, fy)}`;
}

const box = rect(4.5, 13, 15, 8.5, 3.5);

export default registerMorpCon(defineMorpCon({
  name: 'earbuds',
  title: 'Earbuds',
  category: 'hardware',
  tier: 'free',
  tags: ['earbuds', 'airpods', 'wireless', 'earphones', 'audio', 'case'],
  states: ['in-case', 'out'],
  duration: 620,
  parts: {
    inside: { role: 'mask', d: box, fill: 1 },
    case: { d: box },
    seam: { d: line(4.5, 16, 19.5, 16) },
    led: { d: circle(12, 18.75, 0.6), fill: 1 },
    left: { d: bud(1, 8.5, 21.5, 0), mask: 'inside', out: { d: bud(1, 8, 11, -12) } },
    right: { d: bud(-1, 15.5, 21.5, 0), mask: 'inside', out: { d: bud(-1, 16, 11, 12) } },
  },
  transitions: {
    'in-case>out': {
      left: { span: 0.8, ease: 'outBack' },
      right: { delay: 0.12, span: 0.8, ease: 'outBack' },
    },
    'out>in-case': {
      left: { span: 0.7, ease: 'in' },
      right: { delay: 0.08, span: 0.7, ease: 'in' },
      case: { delay: 0.75, span: 0.25, pop: 0.04 },
      led: { delay: 0.75, span: 0.25, pop: 0.4 },
    },
  },
}));
