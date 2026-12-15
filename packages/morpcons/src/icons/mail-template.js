/** @mc-source  Email Template: blank ↔ filled — the page tucked in the envelope fills with a header block and text lines. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, polygon, rect } from '../shapes.js';

const HEAD = [12, 6];

export default registerMorpCon(defineMorpCon({
  name: 'mail-template',
  title: 'Email Template',
  category: 'inbox',
  tier: 'paid',
  tags: ['email template', 'layout', 'design', 'reusable', 'marketing', 'newsletter'],
  states: ['blank', 'filled'],
  duration: 620,
  parts: {
    pocket: { role: 'mask', d: polygon([2, 10], [12, 16], [22, 10], [22, 22], [2, 22]), fill: 1, maskWidth: 2.4 },
    page: { d: 'M 5 13 L 5 4 A 1.5 1.5 0 0 1 6.5 2.5 L 17.5 2.5 A 1.5 1.5 0 0 1 19 4 L 19 13', mask: 'pocket' },
    head: { d: rect(8, 5, 8, 2.5, 0.5), origin: HEAD, fill: 0, scale: 0.4, opacity: 0, filled: { fill: 1, scale: 1, opacity: 1 } },
    l1: { d: line(8, 10, 16, 10), draw: 0, filled: { draw: 1 } },
    l2: { d: line(9.5, 12.5, 14.5, 12.5), draw: 0, filled: { draw: 1 } },
    body: { d: 'M 2 10 L 2 19 A 2 2 0 0 0 4 21 L 20 21 A 2 2 0 0 0 22 19 L 22 10' },
    flap: { d: 'M 2 10 L 12 16 L 22 10' },
  },
  transitions: {
    'blank>filled': {
      head: { span: 0.5, ease: 'outBack' },
      l1: { delay: 0.35, span: 0.4, ease: 'out' },
      l2: { delay: 0.5, span: 0.4, ease: 'out' },
    },
    'filled>blank': {
      l2: { span: 0.35 },
      l1: { delay: 0.1, span: 0.35 },
      head: { delay: 0.3, span: 0.5 },
    },
  },
}));
