/** @mc-source  RFID Blocking: exposed ↔ shielded — a sleeve slides up over the card and cuts off its wireless arcs. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, rect } from '../shapes.js';

const SLEEVE = rect(2, 10, 15, 11, 2);
const slide = { y: 12, opacity: 0, shielded: { y: 0, opacity: 1 } };
const wave = (r) => ({ d: arc(15, 9, r, -60, 20), shielded: { draw: 0, opacity: 0 } });

export default registerMorpCon(defineMorpCon({
  name: 'rfid-block',
  title: 'RFID Blocking',
  category: 'privacy',
  tier: 'paid',
  tags: ['rfid', 'nfc block', 'contactless', 'skimming', 'card sleeve', 'wallet'],
  states: ['exposed', 'shielded'],
  duration: 750,
  parts: {
    m: { role: 'mask', d: SLEEVE, fill: 1, maskWidth: 2.4, ...slide },
    card: { d: rect(3.5, 5, 12, 14, 1.5), mask: 'm' },
    chip: { d: rect(6, 7.5, 3.5, 3, 0.6), mask: 'm' },
    sleeve: { d: SLEEVE, ...slide },
    w1: wave(3.5),
    w2: wave(6.5),
  },
  transitions: {
    'exposed>shielded': {
      m: { span: 0.6, ease: 'out' },
      sleeve: { span: 0.6, ease: 'out' },
      w2: { delay: 0.3, span: 0.35 },
      w1: { delay: 0.4, span: 0.35 },
    },
    'shielded>exposed': {
      m: { span: 0.6, ease: 'in' },
      sleeve: { span: 0.6, ease: 'in' },
      w1: { delay: 0.5, span: 0.4 },
      w2: { delay: 0.6, span: 0.4 },
    },
  },
}));
