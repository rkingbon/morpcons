/** @mc-source  Soda Can: closed ↔ opened — the tab lifts with a pop and fizz bubbles rise out of the top. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, rect } from '../shapes.js';

const bubble = (x, y, r) => ({ d: circle(x, y, r), fill: 1, scale: 0, origin: [x, y + 3], y: 3, opened: { scale: 1, y: 0 } });

export default registerMorpCon(defineMorpCon({
  name: 'soda',
  title: 'Soda Can',
  category: 'food',
  tier: 'paid',
  tags: ['soda', 'can', 'pop', 'fizzy', 'drink'],
  states: ['closed', 'opened'],
  duration: 560,
  parts: {
    can: { d: rect(6, 7, 12, 14.5, 2.5) },
    top: { d: line(6, 10.5, 18, 10.5) },
    bottom: { d: line(6, 18, 18, 18) },
    tab: { d: line(12, 7, 15, 7), origin: [12, 7], opened: { rotate: -60 } },
    b0: bubble(8.5, 3.5, 0.6),
    b1: bubble(11, 2.5, 0.5),
  },
  loops: {
    opened: (t) => ({
      b0: { y: -((t / 900) % 1) * 1.2, opacity: 1 - ((t / 900) % 1) * 0.7 },
      b1: { y: -((t / 900 + 0.5) % 1) * 1.2, opacity: 1 - ((t / 900 + 0.5) % 1) * 0.7 },
    }),
  },
  transitions: {
    'closed>opened': {
      tab: { span: 0.45, ease: 'outBack' },
      b0: { delay: 0.35, span: 0.6, ease: 'out' },
      b1: { delay: 0.45, span: 0.55, ease: 'out' },
    },
    'opened>closed': {
      b0: { span: 0.35 },
      b1: { span: 0.35 },
      tab: { delay: 0.25, span: 0.6 },
    },
  },
}));
