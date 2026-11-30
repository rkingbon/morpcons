/** @mc-source  Bars → Growth: the three bars tip over and link up into one rising trend line with an arrowhead. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly } from '../shapes.js';

// Trend line points; bar i becomes segment i.
const P = [[6.5, 17], [10.5, 12], [14, 15], [20, 9]];

export default registerMorpCon(defineMorpCon({
  name: 'chart-arrow',
  title: 'Chart to Arrow',
  category: 'work',
  tier: 'paid',
  tags: ['chart', 'bar chart', 'graph', 'growth', 'trend', 'arrow', 'analytics', 'increase', 'stats', 'revenue'],
  states: ['bars', 'growth'],
  duration: 660,
  parts: {
    axis: { d: poly([3, 3], [3, 21], [21, 21]) },
    bar1: { d: line(8, 17, 8, 13), growth: { d: line(...P[0], ...P[1]) } },
    bar2: { d: line(13, 17, 13, 9), growth: { d: line(...P[1], ...P[2]) } },
    bar3: { d: line(18, 17, 18, 5), growth: { d: line(...P[2], ...P[3]) } },
    head: { d: poly([15.6, 9], [20, 9], [20, 13.4]), origin: [20, 9], scale: 0, opacity: 0, growth: { scale: 1, opacity: 1 } },
  },
  transitions: {
    'bars>growth': {
      bar1: { span: 0.55, ease: 'inOut' },
      bar2: { delay: 0.1, span: 0.55, ease: 'inOut' },
      bar3: { delay: 0.2, span: 0.55, ease: 'inOut' },
      head: { delay: 0.65, span: 0.35, ease: 'outBack', hop: 1.5 },
    },
    'growth>bars': {
      head: { span: 0.25 },
      bar3: { delay: 0.1, span: 0.6, ease: 'outBack' },
      bar2: { delay: 0.2, span: 0.6, ease: 'outBack' },
      bar1: { delay: 0.3, span: 0.6, ease: 'outBack' },
    },
  },
}));
