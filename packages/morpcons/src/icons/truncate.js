/** @mc-source  Truncate: full ↔ truncated — the last text line pulls back from the right and three dots pop in one by one where it ended. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line } from '../shapes.js';

const dot = (x) => ({ d: circle(x, 17, 0.25), origin: [x, 17], opacity: 0, scale: 0, truncated: { opacity: 1, scale: 1 } });

export default registerMorpCon(defineMorpCon({
  name: 'truncate',
  title: 'Truncate',
  category: 'text',
  tier: 'paid',
  tags: ['truncate', 'ellipsis', 'shorten', 'overflow', 'clip', 'text'],
  states: ['full', 'truncated'],
  duration: 600,
  parts: {
    l1: { d: line(3, 7, 21, 7) },
    l2: { d: line(3, 17, 21, 17), truncated: { d: line(3, 17, 11, 17) } },
    d1: dot(14.5),
    d2: dot(17.5),
    d3: dot(20.5),
  },
  timing: {
    l2: { span: 0.5, ease: 'inOut' },
    d1: { delay: 0.4, span: 0.4, ease: 'outBack' },
    d2: { delay: 0.5, span: 0.4, ease: 'outBack' },
    d3: { delay: 0.6, span: 0.4, ease: 'outBack' },
  },
  transitions: {
    'truncated>full': { d3: { delay: 0, span: 0.3 }, d2: { delay: 0.05, span: 0.3 }, d1: { delay: 0.1, span: 0.3 }, l2: { delay: 0.25, span: 0.75 } },
  },
}));
