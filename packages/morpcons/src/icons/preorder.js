/** @mc-source  Pre-order: idle ↔ reserved — a clock badge pops onto the shopping bag and its hand ticks forward. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, circle, line, rect } from '../shapes.js';

const C = [17, 17];
const pop = { origin: C, opacity: 0, scale: 0.3, reserved: { opacity: 1, scale: 1 } };

export default registerMorpCon(defineMorpCon({
  name: 'preorder',
  title: 'Pre-order',
  category: 'retail',
  tier: 'paid',
  tags: ['preorder', 'reserve', 'coming soon', 'backorder', 'launch'],
  states: ['idle', 'reserved'],
  duration: 800,
  parts: {
    m: { role: 'mask', d: circle(17, 17, 4.5), fill: 1, maskWidth: 2.4, ...pop },
    bag: { d: rect(3, 8, 14, 13, 2), mask: 'm' },
    handle: { d: arc(10, 8, 3, 180, 360) },
    face: { d: circle(17, 17, 4.5), ...pop },
    hand: { d: line(17, 17, 17, 14.6) + ' L 18.6 18', origin: C, opacity: 0, rotate: -90, reserved: { opacity: 1, rotate: 0 } },
  },
  timing: {
    m: { span: 0.5, ease: 'outBack' }, face: { span: 0.5, ease: 'outBack' },
    hand: { delay: 0.35, span: 0.65, ease: 'spring' },
  },
  transitions: { 'reserved>idle': { hand: { delay: 0, span: 0.4, ease: 'inOut' }, m: { delay: 0.2, span: 0.5 }, face: { delay: 0.2, span: 0.5 } } },
}));
