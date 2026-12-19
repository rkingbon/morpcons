/** @mc-source  Fax: idle ↔ sending — the sheet feeds down into the machine top and signal waves pulse out beside it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, circle, line, rect } from '../shapes.js';

const W = [16.5, 6];

export default registerMorpCon(defineMorpCon({
  name: 'fax',
  title: 'Fax',
  category: 'documents',
  tier: 'paid',
  tags: ['fax', 'facsimile', 'office', 'send', 'machine'],
  states: ['idle', 'sending'],
  duration: 640,
  parts: {
    // hides the part of the sheet that has fed into the machine
    slot: { role: 'mask', d: rect(8, 10.6, 15, 12), fill: 1, maskWidth: 0 },
    handset: { d: rect(2, 4, 5, 17, 2.5) },
    body: { d: 'M 7 10 L 20 10 A 2 2 0 0 1 22 12 L 22 19 A 2 2 0 0 1 20 21 L 7 21' },
    paper: { d: rect(9.5, 3, 7, 9, 1), mask: 'slot', sending: { d: rect(9.5, 6.5, 7, 9, 1) } },
    keys: { d: line(10.5, 14.5, 18.5, 14.5) + ' ' + circle(11, 17.8, 0.2) + ' ' + circle(14.5, 17.8, 0.2) + ' ' + circle(18, 17.8, 0.2) },
    w1: { d: arc(W[0], W[1], 2.6, -40, 40), opacity: 0, draw: 0, sending: { opacity: 1, draw: 1 } },
    w2: { d: arc(W[0], W[1], 4.8, -40, 40), opacity: 0, draw: 0, sending: { opacity: 1, draw: 1 } },
  },
  loops: {
    sending: (t) => ({
      w1: { opacity: 0.45 + 0.55 * Math.max(0, Math.sin(t / 220)) },
      w2: { opacity: 0.45 + 0.55 * Math.max(0, Math.sin(t / 220 - 1.2)) },
    }),
  },
  timing: {
    paper: { span: 0.6, ease: 'inOut' },
    w1: { delay: 0.45, span: 0.4, ease: 'out' },
    w2: { delay: 0.6, span: 0.4, ease: 'out' },
  },
  transitions: { 'sending>idle': { w1: { delay: 0, span: 0.35 }, w2: { delay: 0, span: 0.35 }, paper: { delay: 0.2, span: 0.8, ease: 'out' } } },
}));
