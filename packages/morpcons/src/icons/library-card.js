/** @mc-source  Library Card: idle ↔ checked-out — the text lines tuck away and a round date stamp lands on the card with a tick. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, poly, rect } from '../shapes.js';

const S = [15.5, 12];

export default registerMorpCon(defineMorpCon({
  name: 'library-card',
  title: 'Library Card',
  category: 'learning',
  tier: 'paid',
  tags: ['library card', 'borrow', 'check out', 'membership', 'library'],
  states: ['idle', 'checked-out'],
  duration: 560,
  parts: {
    card: { d: rect(2, 5, 20, 14, 2) },
    book: { d: rect(5, 8.5, 4.5, 7, 1) },
    l1: { d: line(12.5, 10, 18.5, 10), 'checked-out': { d: line(12.5, 10, 12.5, 10), opacity: 0 } },
    l2: { d: line(12.5, 14, 16.5, 14), 'checked-out': { d: line(12.5, 14, 12.5, 14), opacity: 0 } },
    stamp: { d: circle(S[0], S[1], 3.6), origin: S, opacity: 0, scale: 1.3, 'checked-out': { opacity: 1, scale: 1 } },
    tick: { d: poly([13.9, 12.1], [15.1, 13.3], [17.2, 11]), draw: 0, 'checked-out': { draw: 1 } },
  },
  transitions: {
    'idle>checked-out': {
      l1: { span: 0.35 },
      l2: { span: 0.35 },
      stamp: { delay: 0.2, span: 0.45, ease: 'out' },
      card: { delay: 0.6, span: 0.4, pop: 0.05 },
      tick: { delay: 0.65, span: 0.35, ease: 'out' },
    },
    'checked-out>idle': {
      tick: { span: 0.3 },
      stamp: { delay: 0.15, span: 0.45, ease: 'out' },
      l1: { delay: 0.5, span: 0.5, ease: 'out' },
      l2: { delay: 0.55, span: 0.45, ease: 'out' },
    },
  },
}));
