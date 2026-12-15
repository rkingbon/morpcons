/** @mc-source  Callout: idle ↔ shown — the note box slides in from the left, its exclamation mark pops and the text lines draw beside it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, rect } from '../shapes.js';

const slide = { x: -2, shown: { x: 0 } };
const L1 = line(11, 10, 18, 10);
const L2 = line(11, 14.5, 16, 14.5);

export default registerMorpCon(defineMorpCon({
  name: 'callout',
  title: 'Callout',
  category: 'text',
  tier: 'paid',
  tags: ['callout', 'admonition', 'note box', 'tip', 'warning box', 'info'],
  states: ['idle', 'shown'],
  duration: 620,
  parts: {
    box: { d: rect(2, 5, 20, 14, 2.5), ...slide },
    edge: { d: line(2.6, 7, 2.6, 17), opacity: 0, x: -2, shown: { opacity: 1, x: 0 } },
    bang: { d: line(7, 9, 7, 12.5), origin: [7, 12], ...slide },
    dot: { d: circle(7, 15.5, 0.25), origin: [7, 15.5], ...slide },
    g1: { d: L1, opacity: 0.3, shown: { opacity: 0 } },
    g2: { d: L2, opacity: 0.3, shown: { opacity: 0 } },
    t1: { d: L1, draw: 0, shown: { draw: 1 } },
    t2: { d: L2, draw: 0, shown: { draw: 1 } },
  },
  transitions: {
    'idle>shown': {
      box: { span: 0.45, ease: 'out' },
      edge: { span: 0.45, ease: 'out' },
      bang: { delay: 0.1, span: 0.55, ease: 'outBack', pop: 0.15 },
      dot: { delay: 0.18, span: 0.5, ease: 'outBack' },
      t1: { delay: 0.35, span: 0.4, ease: 'out' },
      t2: { delay: 0.5, span: 0.4, ease: 'out' },
      g1: { delay: 0.35, span: 0.4 }, g2: { delay: 0.5, span: 0.4 },
    },
    'shown>idle': { t1: { span: 0.4 }, t2: { span: 0.4 }, box: { delay: 0.3, span: 0.6 }, edge: { delay: 0.3, span: 0.6 }, bang: { delay: 0.3, span: 0.6 }, dot: { delay: 0.3, span: 0.6 } },
  },
}));
