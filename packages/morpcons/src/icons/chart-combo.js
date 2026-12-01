/** @mc-source  Combo Chart: bars ↔ combo — a line draws over the bar tops, dropping a dot above each one. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, poly } from '../shapes.js';

const xs = [8, 13, 18];
const tops = [14, 15.5, 12.5];
const pts = [[8, 9.5], [13, 11.5], [18, 6]];

const dots = {};
pts.forEach(([x, y], i) => {
  dots[`dot${i}`] = { d: circle(x, y, 1.2), fill: 1, origin: [x, y], scale: 0, combo: { scale: 1 } };
});

export default registerMorpCon(defineMorpCon({
  name: 'chart-combo',
  title: 'Combo Chart',
  category: 'data-visuals',
  tier: 'paid',
  tags: ['combo', 'mixed', 'bar and line', 'overlay', 'dual axis'],
  states: ['bars', 'combo'],
  duration: 620,
  parts: {
    axis: { d: 'M 3 3 L 3 19 A 2 2 0 0 0 5 21 L 21 21' },
    bar0: { d: line(xs[0], 17, xs[0], tops[0]) },
    bar1: { d: line(xs[1], 17, xs[1], tops[1]) },
    bar2: { d: line(xs[2], 17, xs[2], tops[2]) },
    trend: { d: poly(...pts), draw: 0, combo: { draw: 1 } },
    ...dots,
  },
  transitions: {
    'bars>combo': {
      trend: { span: 0.75, ease: 'inOut' },
      dot0: { span: 0.3, ease: 'outBack' },
      dot1: { delay: 0.3, span: 0.35, ease: 'outBack' },
      dot2: { delay: 0.65, span: 0.35, ease: 'outBack' },
    },
    'combo>bars': {
      dot2: { span: 0.3 },
      dot1: { delay: 0.15, span: 0.3 },
      dot0: { delay: 0.3, span: 0.3 },
      trend: { delay: 0.1, span: 0.75 },
    },
  },
}));
