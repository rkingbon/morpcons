/** @mc-source  Scatter Plot: scattered ↔ trend — loose dots drift into a diagonal band and a fit line draws through them. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line } from '../shapes.js';

const loose = [[8, 8], [16.5, 16], [10.5, 15.5], [14, 6.5], [19, 10.5]];
const band = [[8, 13.8], [10.5, 15.2], [13, 9.2], [16, 10], [18.5, 4.4]];

const dots = {};
loose.forEach(([x, y], i) => {
  dots[`d${i}`] = { d: circle(x, y, 1), fill: 1, trend: { d: circle(band[i][0], band[i][1], 1), fill: 1 } };
});

export default registerMorpCon(defineMorpCon({
  name: 'chart-scatter',
  title: 'Scatter Plot',
  category: 'data-visuals',
  tier: 'free',
  tags: ['scatter', 'plot', 'correlation', 'dots', 'regression'],
  states: ['scattered', 'trend'],
  duration: 620,
  parts: {
    axis: { d: 'M 3 3 L 3 19 A 2 2 0 0 0 5 21 L 21 21' },
    ...dots,
    fit: { d: line(6.5, 17, 20, 4.5), draw: 0, trend: { draw: 1 } },
  },
  transitions: {
    'scattered>trend': {
      ...Object.fromEntries(Object.keys(dots).map((k, i) => [k, { delay: i * 0.05, span: 0.6, ease: 'out' }])),
      fit: { delay: 0.55, span: 0.45, ease: 'out' },
    },
    'trend>scattered': {
      fit: { span: 0.35 },
      ...Object.fromEntries(Object.keys(dots).map((k, i) => [k, { delay: 0.25 + i * 0.05, span: 0.55, ease: 'outBack' }])),
    },
  },
}));
