/** @mc-source  Hazardous Goods: idle → warning — a diamond hazard label flips onto the box face and pulses. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, polygon, rect } from '../shapes.js';

const label = ['diamond', 'bang', 'dot'];
const flip = { scale: 0, rotate: -90, opacity: 0 };
const on = { scale: 1, rotate: 0, opacity: 1 };

export default registerMorpCon(defineMorpCon({
  name: 'hazardous',
  title: 'Hazardous Goods',
  category: 'shipping',
  tier: 'paid',
  tags: ['hazmat', 'dangerous goods', 'hazardous', 'flammable', 'warning'],
  states: ['idle', 'warning'],
  duration: 600,
  parts: {
    box: { d: rect(3, 3, 18, 18, 2) },
    tape: { d: line(12, 3, 12, 7.5), warning: { d: line(12, 3, 12, 5) } },
    diamond: { d: polygon([12, 7.5], [17.5, 13], [12, 18.5], [6.5, 13]), origin: [12, 13], ...flip, warning: on },
    bang: { d: line(12, 10.8, 12, 13.6), origin: [12, 13], ...flip, warning: on },
    dot: { d: circle(12, 15.8, 0.7), fill: 1, origin: [12, 13], ...flip, warning: on },
  },
  loops: {
    warning: (t) => Object.fromEntries(label.map((k) => [k, { scale: 1 + 0.06 * Math.max(0, Math.sin(t / 220)) }])),
  },
  transitions: {
    'idle>warning': { tape: { span: 0.3 }, diamond: { delay: 0.1, span: 0.7, ease: 'outBack' }, bang: { delay: 0.3, span: 0.6, ease: 'outBack' }, dot: { delay: 0.35, span: 0.6, ease: 'outBack' } },
    'warning>idle': { diamond: { span: 0.5, ease: 'in' }, bang: { span: 0.4, ease: 'in' }, dot: { span: 0.4, ease: 'in' }, tape: { delay: 0.5, span: 0.4 } },
  },
}));
