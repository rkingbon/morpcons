/** @mc-source  Bar Chart: low ↔ high — the bars grow up from the baseline in a wave. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'chart-bar',
  title: 'Bar Chart',
  category: 'data-visuals',
  tier: 'paid',
  tags: ['chart', 'bar chart', 'analytics', 'stats', 'graph', 'growth', 'report', 'metrics'],
  states: ['low', 'high'],
  duration: 600,
  parts: {
    axis: { d: 'M 3 3 L 3 19 A 2 2 0 0 0 5 21 L 21 21' },
    bar1: { d: line(8, 17, 8, 14), high: { d: line(8, 17, 8, 12) } },
    bar2: { d: line(13, 17, 13, 12), high: { d: line(13, 17, 13, 8) } },
    bar3: { d: line(18, 17, 18, 15), high: { d: line(18, 17, 18, 5) } },
  },
  timing: {
    bar1: { span: 0.6, ease: 'outBack' },
    bar2: { delay: 0.15, span: 0.6, ease: 'outBack' },
    bar3: { delay: 0.3, span: 0.7, ease: 'outBack' },
  },
}));
