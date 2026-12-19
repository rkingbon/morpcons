/** @mc-source  Timeline: collapsed ↔ expanded — the spine grows longer, its event dots spread apart and short bars slide out from each dot. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line } from '../shapes.js';

const dots = (ys) => ys.map((y) => circle(6, y, 1)).join(' ');
const bars = (ys, xs) => ys.map((y, i) => line(10, y, xs[i], y)).join(' ');
const C = [7, 12, 17];
const E = [4.5, 12, 19.5];

export default registerMorpCon(defineMorpCon({
  name: 'timeline',
  title: 'Timeline',
  category: 'layout',
  tier: 'paid',
  tags: ['timeline', 'history', 'activity', 'events', 'feed', 'log'],
  states: ['collapsed', 'expanded'],
  duration: 560,
  parts: {
    spine: { d: line(6, 7, 6, 17), expanded: { d: line(6, 4.5, 6, 19.5) } },
    dots: { d: dots(C), fill: 1, expanded: { d: dots(E) } },
    bars: { d: bars(C, [13, 13, 13]), expanded: { d: bars(E, [20, 16, 18.5]) } },
  },
  transitions: {
    'collapsed>expanded': { spine: { span: 0.6, ease: 'outBack' }, dots: { span: 0.6, ease: 'outBack' }, bars: { delay: 0.3, span: 0.7, ease: 'outBack' } },
    'expanded>collapsed': { bars: { span: 0.5 }, spine: { delay: 0.3, span: 0.7 }, dots: { delay: 0.3, span: 0.7 } },
  },
}));
