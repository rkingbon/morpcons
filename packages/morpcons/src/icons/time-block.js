/** @mc-source  Time Block: empty ↔ blocked — a solid block drags down the day column and fills a span of hours. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, rect } from '../shapes.js';

const hr = { opacity: 0.35 };

export default registerMorpCon(defineMorpCon({
  name: 'time-block',
  title: 'Time Block',
  category: 'time',
  tier: 'paid',
  tags: ['time blocking', 'focus time', 'block calendar', 'plan day', 'reserve'],
  states: ['empty', 'blocked'],
  duration: 640,
  parts: {
    frame: { d: rect(3, 3, 18, 18, 2.5) },
    gutter: { d: line(8.5, 3, 8.5, 21) },
    t1: { d: circle(5.75, 7.5, 0) },
    t2: { d: circle(5.75, 12, 0) },
    t3: { d: circle(5.75, 16.5, 0) },
    h1: { d: line(11, 7.5, 18.5, 7.5), ...hr },
    h2: { d: line(11, 12, 18.5, 12), ...hr },
    h3: { d: line(11, 16.5, 18.5, 16.5), ...hr },
    block: { d: rect(11.5, 6.5, 6.5, 1, 0.5), fill: 1, opacity: 0, blocked: { d: rect(11.5, 6.5, 6.5, 8.5, 1.5), opacity: 1 } },
  },
  timing: {
    block: { span: 1, ease: 'outBack' },
  },
  transitions: {
    'blocked>empty': { block: { span: 0.6, ease: 'in' } },
  },
}));
