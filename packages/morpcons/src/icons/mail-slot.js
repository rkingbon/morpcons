/** @mc-source  Mail Slot: idle ↔ delivered — the door slot's flap swings open and a letter slides down through it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { poly, rect } from '../shapes.js';

const LETTER = rect(8, 3, 8, 11.5, 1);
const drop = { y: -7, opacity: 0, delivered: { y: 0, opacity: 1 } };

export default registerMorpCon(defineMorpCon({
  name: 'mail-slot',
  title: 'Mail Slot',
  category: 'inbox',
  tier: 'paid',
  tags: ['mail slot', 'letterbox', 'door', 'delivery', 'post', 'letter'],
  states: ['idle', 'delivered'],
  duration: 680,
  parts: {
    m: { role: 'mask', d: LETTER, fill: 1, maskWidth: 2.4, ...drop },
    plate: { d: rect(2, 9, 20, 11, 2), mask: 'm' },
    flap: {
      d: 'M 6 14.5 L 18 14.5 L 18 14.5 L 6 14.5 Z',
      delivered: { d: 'M 6 14.5 L 18 14.5 L 17 17 L 7 17 Z' },
    },
    letter: { d: LETTER, ...drop },
    fold: { d: poly([8, 5], [12, 8], [16, 5]), ...drop },
  },
  timing: {
    flap: { span: 0.4, ease: 'outBack' },
    m: { delay: 0.3, span: 0.7, ease: 'out' },
    letter: { delay: 0.3, span: 0.7, ease: 'out' },
    fold: { delay: 0.3, span: 0.7, ease: 'out' },
  },
  transitions: {
    'delivered>idle': {
      m: { span: 0.6, ease: 'in' }, letter: { span: 0.6, ease: 'in' }, fold: { span: 0.6, ease: 'in' },
      flap: { delay: 0.5, span: 0.5 },
    },
  },
}));
