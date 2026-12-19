/** @mc-source  Flash Sale: idle ↔ active — a lightning bolt strikes down into the price tag, which shakes. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, polygon } from '../shapes.js';

const P = [12, 12];
const BOLT = polygon([15.5, 7.5], [11, 13], [14, 13], [12.5, 17], [17.5, 11], [14.5, 11]);

export default registerMorpCon(defineMorpCon({
  name: 'flash-sale',
  title: 'Flash Sale',
  category: 'retail',
  tier: 'paid',
  tags: ['flash sale', 'limited time', 'deal', 'lightning', 'hurry'],
  states: ['idle', 'active'],
  duration: 800,
  parts: {
    tag: { d: 'M 2.5 12 L 7.5 5.5 L 19.5 5.5 Q 21.5 5.5 21.5 7.5 L 21.5 16.5 Q 21.5 18.5 19.5 18.5 L 7.5 18.5 Z', origin: P },
    hole: { d: circle(7, 12, 1), origin: P },
    price: { d: line(11.5, 12, 17.5, 12), origin: P, active: { opacity: 0, d: line(14.5, 12, 14.5, 12) } },
    bolt: { d: BOLT, origin: P, opacity: 0, y: -10, active: { opacity: 1, y: 0 } },
  },
  timing: { bolt: { span: 0.35, ease: 'in' }, price: { span: 0.3 } },
  transitions: {
    'idle>active': { tag: { delay: 0.3, span: 0.7, wiggle: 8 }, hole: { delay: 0.3, span: 0.7, wiggle: 8 }, bolt: { span: 0.35 } },
    'active>idle': { bolt: { span: 0.4, ease: 'out' }, price: { delay: 0.3, span: 0.4 } },
  },
}));
