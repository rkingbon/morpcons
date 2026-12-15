/** @mc-source  Terms: unread ↔ accepted — the text lines scroll up as if read through, then the checkbox at the bottom fills with a check. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly, rect } from '../shapes.js';

const UP = -3.5;
const text = (y, x2) => line(8, y, x2, y);

export default registerMorpCon(defineMorpCon({
  name: 'terms',
  title: 'Terms',
  category: 'identity',
  tier: 'paid',
  tags: ['terms', 'agreement', 'tos', 'accept', 'legal', 'consent'],
  states: ['unread', 'accepted'],
  duration: 640,
  parts: {
    page: { d: rect(4, 2, 16, 19.5, 2.5) },
    // three text lines on a scroll: the top one leaves, the bottom one arrives
    t1: { d: text(5.5, 16), accepted: { y: UP, opacity: 0 } },
    t2: { d: text(9, 14), accepted: { y: UP } },
    t3: { d: text(12.5, 16), opacity: 0, accepted: { y: UP, opacity: 1 } },
    tick: { role: 'mask', d: poly([8.6, 15.9], [9.85, 17.1], [11.9, 14.6]), maskWidth: 0.9, draw: 0, accepted: { draw: 1 } },
    box: { d: rect(7.5, 13, 5.5, 5.5, 1.25), mask: 'tick', origin: [10.25, 15.75], accepted: { fill: 1 } },
    label: { d: line(15.5, 15.75, 16.5, 15.75) },
  },
  transitions: {
    'unread>accepted': {
      t1: { span: 0.5, ease: 'inOut' },
      t2: { span: 0.5, ease: 'inOut' },
      t3: { span: 0.5, ease: 'inOut' },
      box: { delay: 0.5, span: 0.45, ease: 'out', pop: 0.15 },
      tick: { delay: 0.6, span: 0.4, ease: 'out' },
    },
    'accepted>unread': {
      tick: { span: 0.35 },
      box: { span: 0.4 },
      t1: { delay: 0.35, span: 0.65, ease: 'inOut' },
      t2: { delay: 0.35, span: 0.65, ease: 'inOut' },
      t3: { delay: 0.35, span: 0.65, ease: 'inOut' },
    },
  },
}));
