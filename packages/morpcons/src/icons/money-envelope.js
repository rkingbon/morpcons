/** @mc-source  Money Envelope: closed ↔ open — the flap flips up and a banknote slides up out of the pocket. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, poly, rect } from '../shapes.js';

// Note above the pocket (the part that hides the flap behind it): zero height when closed.
const noteTop = (y) => rect(7.5, y, 9, 10 - y, 1.5);

export default registerMorpCon(defineMorpCon({
  name: 'money-envelope',
  title: 'Money Envelope',
  category: 'money',
  tier: 'paid',
  tags: ['envelope', 'red envelope', 'cash gift', 'budget envelope', 'bonus'],
  states: ['closed', 'open'],
  duration: 620,
  parts: {
    pocket: { role: 'mask', d: rect(3, 10, 18, 11, 2), fill: 1, maskWidth: 1 },
    shown: { role: 'mask', d: noteTop(10), fill: 1, maskWidth: 1, open: { d: noteTop(5) } },
    flap: { d: poly([3.8, 11], [12, 16.5], [20.2, 11]), mask: 'shown', open: { d: poly([3.8, 11], [12, 2.5], [20.2, 11]) } },
    note: { d: rect(7.5, 12, 9, 8, 1.5), mask: 'pocket', open: { d: rect(7.5, 5, 9, 8, 1.5) } },
    coin: { d: circle(12, 15, 1.1), fill: 1, mask: 'pocket', open: { d: circle(12, 7.6, 1.1) } },
    body: { d: rect(3, 10, 18, 11, 2) },
  },
  transitions: {
    'closed>open': {
      flap: { span: 0.45, ease: 'inOut' },
      note: { delay: 0.35, span: 0.65, ease: 'outBack' },
      coin: { delay: 0.35, span: 0.65, ease: 'outBack' },
      shown: { delay: 0.35, span: 0.65, ease: 'outBack' },
    },
    'open>closed': {
      note: { span: 0.5, ease: 'in' }, coin: { span: 0.5, ease: 'in' }, shown: { span: 0.5, ease: 'in' },
      flap: { delay: 0.5, span: 0.5, ease: 'inOut' },
    },
  },
}));
