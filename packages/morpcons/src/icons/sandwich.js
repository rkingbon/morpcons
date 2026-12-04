/** @mc-source  Sandwich: open ↔ closed — the top slice flips down onto the filling and a pick with an olive spears it shut. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, poly, rect } from '../shapes.js';

const zig = (y) => poly(...Array.from({ length: 10 }, (_, i) => [3 + i * 2, i % 2 ? y + 1.2 : y]));

export default registerMorpCon(defineMorpCon({
  name: 'sandwich',
  title: 'Sandwich',
  category: 'food',
  tier: 'paid',
  tags: ['sandwich', 'lunch', 'sub', 'deli', 'bread'],
  states: ['open', 'closed'],
  duration: 600,
  parts: {
    bottom: { d: rect(3, 16.5, 18, 4, 2) },
    filling: { d: zig(13.8) },
    top: { d: rect(3, 8.5, 18, 4, 2), origin: [3.5, 10.5], rotate: -8, y: -3.5, closed: { rotate: 0, y: 0 } },
    pick: { d: line(17, 3.5, 17, 8.5), draw: 0, closed: { draw: 1 } },
    olive: { d: circle(17, 3.3, 1.2), fill: 1, scale: 0, origin: [17, 3.3], closed: { scale: 1 } },
  },
  transitions: {
    'open>closed': {
      top: { span: 0.7, ease: 'spring' },
      filling: { delay: 0.5, span: 0.4, pop: 0.05 },
      pick: { delay: 0.6, span: 0.4, ease: 'out' },
      olive: { delay: 0.7, span: 0.3, ease: 'outBack' },
    },
    'closed>open': {
      olive: { span: 0.3 },
      pick: { span: 0.3 },
      top: { delay: 0.2, span: 0.7, ease: 'outBack' },
    },
  },
}));
