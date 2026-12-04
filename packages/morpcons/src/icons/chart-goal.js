/** @mc-source  Goal Line: below ↔ reached — the bars rise until the tallest crosses the dashed goal line, whose dashes join into a solid line. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line } from '../shapes.js';

const G = 7.5;

export default registerMorpCon(defineMorpCon({
  name: 'chart-goal',
  title: 'Goal Line',
  category: 'data-visuals',
  tier: 'paid',
  tags: ['goal', 'target', 'threshold', 'quota', 'benchmark'],
  states: ['below', 'reached'],
  duration: 620,
  parts: {
    axis: { d: 'M 3 3 L 3 19 A 2 2 0 0 0 5 21 L 21 21' },
    bar1: { d: line(8, 17, 8, 15), reached: { d: line(8, 17, 8, 13) } },
    bar2: { d: line(13, 17, 13, 12.5), reached: { d: line(13, 17, 13, 10) } },
    bar3: { d: line(18, 17, 18, 11), reached: { d: line(18, 17, 18, 4) } },
    g1: { d: line(6, G, 7, G), reached: { d: line(6, G, 11, G) } },
    g2: { d: line(11, G, 12, G), reached: { d: line(11, G, 16, G) } },
    g3: { d: line(16, G, 17, G), reached: { d: line(16, G, 21, G) } },
  },
  transitions: {
    'below>reached': {
      bar1: { span: 0.55, ease: 'outBack' },
      bar2: { delay: 0.1, span: 0.55, ease: 'outBack' },
      bar3: { delay: 0.2, span: 0.6, ease: 'outBack' },
      g1: { delay: 0.55, span: 0.45, ease: 'out' },
      g2: { delay: 0.6, span: 0.4, ease: 'out' },
      g3: { delay: 0.65, span: 0.35, ease: 'out' },
    },
    'reached>below': {
      g1: { span: 0.4 }, g2: { span: 0.4 }, g3: { span: 0.4 },
      bar3: { delay: 0.25, span: 0.7 }, bar2: { delay: 0.3, span: 0.65 }, bar1: { delay: 0.35, span: 0.6 },
    },
  },
}));
