/** @mc-source  SD Card: ejected ↔ inserted — the clipped-corner card slides into the reader until only its top shows. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, polygon, rect } from '../shapes.js';

const card = (dy) => polygon([10, 2.5 + dy], [16.5, 2.5 + dy], [16.5, 12 + dy], [7.5, 12 + dy], [7.5, 5 + dy]);
const contacts = (dy) => `M 11 ${5.5 + dy} L 11 ${7.5 + dy} M 13.5 ${5.5 + dy} L 13.5 ${7.5 + dy}`;
const DROP = 7;

export default registerMorpCon(defineMorpCon({
  name: 'sd-card',
  title: 'SD Card',
  category: 'hardware',
  tier: 'paid',
  tags: ['sd card', 'memory card', 'camera', 'storage', 'microsd', 'card'],
  states: ['ejected', 'inserted'],
  duration: 560,
  parts: {
    slot: { role: 'mask', d: rect(2, 15.5, 20, 8, 0), fill: 1 },
    reader: { d: rect(3, 15.5, 18, 6, 2) },
    card: { d: card(0), mask: 'slot', inserted: { d: card(DROP) } },
    contacts: { d: contacts(0), mask: 'slot', inserted: { d: contacts(DROP) } },
    led: { d: circle(17.5, 18.5, 0.6), fill: 1, opacity: 0, inserted: { opacity: 1 } },
  },
  transitions: {
    'ejected>inserted': {
      card: { span: 0.75, ease: 'in' },
      contacts: { span: 0.75, ease: 'in' },
      reader: { delay: 0.7, span: 0.3, pop: 0.03 },
      led: { delay: 0.7, span: 0.3, pop: 0.4 },
    },
    'inserted>ejected': {
      led: { span: 0.3 },
      card: { delay: 0.1, span: 0.9, ease: 'outBack' },
      contacts: { delay: 0.1, span: 0.9, ease: 'outBack' },
    },
  },
}));
