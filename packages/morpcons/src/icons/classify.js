/** @mc-source  Classify: mixed ↔ sorted — scattered circles and squares slide apart into two tidy columns. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, polygon } from '../shapes.js';

const sq = (cx, cy, deg, h = 2.4) => {
  const pts = [];
  for (let i = 0; i < 4; i++) {
    const a = ((deg + 45 + i * 90) * Math.PI) / 180;
    pts.push([cx + h * Math.SQRT2 * Math.cos(a), cy + h * Math.SQRT2 * Math.sin(a)]);
  }
  return polygon(...pts);
};
const R = 2.5;

export default registerMorpCon(defineMorpCon({
  name: 'classify',
  title: 'Classify',
  category: 'ai',
  tier: 'paid',
  tags: ['classify', 'sort', 'categorize', 'label', 'group', 'ai'],
  states: ['mixed', 'sorted'],
  duration: 560,
  parts: {
    c1: { d: circle(13, 4.5, R), sorted: { d: circle(6.5, 5, R) } },
    c2: { d: circle(18.5, 11, R), sorted: { d: circle(6.5, 12, R) } },
    c3: { d: circle(5, 17.5, R), sorted: { d: circle(6.5, 19, R) } },
    s1: { d: sq(5, 5.5, 20), sorted: { d: sq(17.5, 5, 0) } },
    s2: { d: sq(11.5, 12, -15), sorted: { d: sq(17.5, 12, 0) } },
    s3: { d: sq(16, 18.5, 30), sorted: { d: sq(17.5, 19, 0) } },
  },
  timing: {
    c1: { span: 0.75 }, s1: { delay: 0.05, span: 0.75 }, c2: { delay: 0.1, span: 0.75 },
    s2: { delay: 0.15, span: 0.75 }, c3: { delay: 0.2, span: 0.75 }, s3: { delay: 0.25, span: 0.75 },
  },
}));
