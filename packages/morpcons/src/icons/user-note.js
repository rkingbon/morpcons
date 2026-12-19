/** @mc-source  Contact Note: idle ↔ noted — the note card slides up onto the person's shoulder and two lines write across it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line } from '../shapes.js';

const BODY = 'M 2 21 L 2 19 A 4 4 0 0 1 6 15 L 12 15 A 4 4 0 0 1 16 19 L 16 21';
// note card with a folded top-right corner, shifted down by dy
const card = (dy) => `M 15.5 ${13 + dy} L 19 ${13 + dy} L 21.5 ${15.5 + dy} L 21.5 ${20 + dy} A 1.5 1.5 0 0 1 20 ${21.5 + dy} L 15.5 ${21.5 + dy} A 1.5 1.5 0 0 1 14 ${20 + dy} L 14 ${14.5 + dy} A 1.5 1.5 0 0 1 15.5 ${13 + dy} Z`;
const DY = 1.5;

export default registerMorpCon(defineMorpCon({
  name: 'user-note',
  title: 'Contact Note',
  category: 'people',
  tier: 'paid',
  tags: ['contact note', 'crm', 'notes', 'customer', 'person', 'log'],
  states: ['idle', 'noted'],
  duration: 680,
  parts: {
    m: { role: 'mask', d: card(DY), fill: 1, maskWidth: 2.4, noted: { d: card(0) } },
    head: { d: circle(9, 7, 4), mask: 'm' },
    body: { d: BODY, mask: 'm' },
    card: { d: card(DY), noted: { d: card(0) } },
    l1: { d: line(16.5, 17, 19, 17), draw: 0, noted: { draw: 1 } },
    l2: { d: line(16.5, 19.5, 18, 19.5), draw: 0, noted: { draw: 1 } },
  },
  timing: {
    m: { span: 0.45, ease: 'outBack' },
    card: { span: 0.45, ease: 'outBack' },
    l1: { delay: 0.45, span: 0.3, ease: 'out' },
    l2: { delay: 0.65, span: 0.3, ease: 'out' },
  },
  transitions: {
    'noted>idle': { l1: { delay: 0, span: 0.3 }, l2: { delay: 0, span: 0.3 }, m: { delay: 0.3, span: 0.6 }, card: { delay: 0.3, span: 0.6 } },
  },
}));
