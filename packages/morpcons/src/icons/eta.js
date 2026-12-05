/** @mc-source  Delivery ETA: estimating ↔ on-time — the clock hand spins beside the box, then the hands give way to a check. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, poly, rect } from '../shapes.js';

const C = [16, 8.5];
const hand = (d) => ({ d, origin: C, 'on-time': { opacity: 0, draw: 0 } });

export default registerMorpCon(defineMorpCon({
  name: 'eta',
  title: 'Delivery ETA',
  category: 'shipping',
  tier: 'paid',
  tags: ['eta', 'arrival', 'estimated', 'delivery time', 'on time'],
  states: ['estimating', 'on-time'],
  duration: 560,
  parts: {
    gap: { role: 'mask', d: circle(16, 8.5, 6), fill: 1 },
    box: { d: rect(2.5, 11, 10, 10, 1.2), mask: 'gap' },
    tape: { d: line(7.5, 11, 7.5, 14) },
    clock: { d: circle(16, 8.5, 5.5) },
    minute: hand(line(16, 8.5, 16, 5.3)),
    hour: hand(line(16, 8.5, 18.2, 8.5)),
    check: { d: poly([13.5, 8.7], [15.3, 10.5], [18.5, 7]), draw: 0, 'on-time': { draw: 1 } },
  },
  loops: {
    estimating: (t) => ({ minute: { rotate: t * 0.6 }, hour: { rotate: t * 0.05 } }),
  },
  transitions: {
    'estimating>on-time': { minute: { span: 0.4 }, hour: { span: 0.4 }, check: { delay: 0.35, span: 0.65, ease: 'out' }, clock: { delay: 0.35, span: 0.65, pop: 0.1 } },
    'on-time>estimating': { check: { span: 0.4 }, minute: { delay: 0.3, span: 0.7, ease: 'outBack' }, hour: { delay: 0.3, span: 0.7, ease: 'outBack' } },
  },
}));
