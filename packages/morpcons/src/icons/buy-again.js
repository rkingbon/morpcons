/** @mc-source  Buy Again: idle ↔ reordered — the circular arrow spins a full turn around the shopping bag and a plus pops in its centre. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, arcHead, line } from '../shapes.js';

const C = [12, 12];
const plus = { origin: [12, 12.9], scale: 0, opacity: 0, reordered: { scale: 1, opacity: 1 } };

export default registerMorpCon(defineMorpCon({
  name: 'buy-again',
  title: 'Buy Again',
  category: 'retail',
  tier: 'paid',
  tags: ['buy again', 'reorder', 'repeat order', 'replenish', 'frequently bought'],
  states: ['idle', 'reordered'],
  duration: 760,
  parts: {
    loop: { d: arc(12, 12, 9.5, -50, 230), origin: C, reordered: { rotate: 360 } },
    head: { d: arcHead(12, 12, 9.5, 230, 3), origin: C, reordered: { rotate: 360 } },
    bag: { d: 'M 8.2 8 L 15.8 8 L 16.8 16.8 L 7.2 16.8 Z' },
    handle: { d: 'M 10 10.5 A 2 2 0 0 0 14 10.5', origin: [12, 11], reordered: { opacity: 0, scale: 0.5 } },
    plusH: { d: line(10.6, 12.9, 13.4, 12.9), ...plus },
    plusV: { d: line(12, 11.5, 12, 14.3), ...plus },
  },
  transitions: {
    'idle>reordered': {
      loop: { span: 0.75, ease: 'inOut' }, head: { span: 0.75, ease: 'inOut' },
      plusH: { delay: 0.55, span: 0.45, ease: 'outBack' }, plusV: { delay: 0.6, span: 0.4, ease: 'outBack' },
    },
    'reordered>idle': {
      plusH: { span: 0.35 }, plusV: { span: 0.35 },
      loop: { delay: 0.2, span: 0.8, ease: 'inOut' }, head: { delay: 0.2, span: 0.8, ease: 'inOut' },
    },
  },
}));
