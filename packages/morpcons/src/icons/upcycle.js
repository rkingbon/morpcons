/** @mc-source  Upcycle: idle ↔ upcycled — the old jar rides the looping arrow upward, loses its lid and comes back holding a sprout. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, arcHead, blob, line, rect } from '../shapes.js';

const O = [13.5, 20.5];
const ride = { span: 0.9, hop: 5, wiggle: 14, ease: 'inOut' };

export default registerMorpCon(defineMorpCon({
  name: 'upcycle',
  title: 'Upcycle',
  category: 'ecology',
  tier: 'paid',
  tags: ['upcycle', 'reuse', 'repurpose', 'diy', 'craft'],
  states: ['idle', 'upcycled'],
  duration: 900,
  parts: {
    loop: { d: arc(12, 12.5, 9, 135, 250), origin: [12, 12.5] },
    head: { d: arcHead(12, 12.5, 9, 250, 2.8), origin: [12, 12.5] },
    jar: { d: rect(9.5, 12, 8, 8.5, 2), origin: O },
    lid: { d: rect(10.5, 9.2, 6, 2.8, 0.8), origin: O, upcycled: { y: -3, opacity: 0, rotate: 25 } },
    stem: { d: line(13.5, 12, 13.5, 6.5), origin: [13.5, 12], draw: 0, upcycled: { draw: 1 } },
    leafL: { d: blob([[13.5, 8.6, 0], [11.6, 5.6], [9.6, 5.2, 0], [11.2, 8.2]]), origin: [13.5, 8.6], scale: 0, upcycled: { scale: 1 } },
    leafR: { d: blob([[13.5, 7.2, 0], [15.2, 4.4], [17.4, 3.8, 0], [15.8, 6.8]]), origin: [13.5, 7.2], scale: 0, upcycled: { scale: 1 } },
  },
  transitions: {
    'idle>upcycled': {
      jar: ride, lid: { span: 0.5, ease: 'out' },
      loop: { span: 0.9, pop: 0.08 }, head: { span: 0.9, pop: 0.08 },
      stem: { delay: 0.6, span: 0.4, ease: 'out' },
      leafL: { delay: 0.75, span: 0.25, ease: 'outBack' }, leafR: { delay: 0.8, span: 0.2, ease: 'outBack' },
    },
    'upcycled>idle': {
      leafL: { span: 0.3 }, leafR: { span: 0.3 }, stem: { delay: 0.15, span: 0.3 },
      jar: { ...ride, delay: 0.1 }, lid: { delay: 0.5, span: 0.5, ease: 'out' },
    },
  },
}));
