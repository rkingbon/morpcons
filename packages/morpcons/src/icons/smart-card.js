/** @mc-source  Smart Card: idle ↔ inserted — the chip card slides sideways into the reader's slot and the reader's light comes on. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, rect } from '../shapes.js';

const IN = 5;

export default registerMorpCon(defineMorpCon({
  name: 'smart-card',
  title: 'Smart Card',
  category: 'identity',
  tier: 'paid',
  tags: ['smart card', 'chip card', 'reader', 'cac', 'piv', 'login'],
  states: ['idle', 'inserted'],
  duration: 600,
  parts: {
    // everything right of the slot is hidden; the mask rides along with the card, so it is moved back
    slot: { role: 'mask', d: rect(13.6, -6, 20, 36), fill: 1, maskWidth: 0.01, inserted: { x: -IN } },
    card: { d: rect(2, 7.5, 10.5, 9, 1.5), mask: 'slot', inserted: { x: IN } },
    chip: { d: rect(4.5, 10.25, 3.5, 3.5, 0.75), mask: 'slot', inserted: { x: IN } },
    reader: { d: rect(15.5, 3, 6, 18, 2) },
    light: { d: circle(18.5, 17.5, 1), fill: 1, origin: [18.5, 17.5], opacity: 0.3, scale: 0.7, inserted: { opacity: 1, scale: 1 } },
  },
  transitions: {
    'idle>inserted': {
      slot: { span: 0.6, ease: 'in' },
      card: { span: 0.6, ease: 'in' },
      chip: { span: 0.6, ease: 'in' },
      light: { delay: 0.6, span: 0.4, ease: 'outBack', pop: 0.15 },
    },
    'inserted>idle': {
      light: { span: 0.3 },
      slot: { delay: 0.15, span: 0.85, ease: 'outBack' },
      card: { delay: 0.15, span: 0.85, ease: 'outBack' },
      chip: { delay: 0.15, span: 0.85, ease: 'outBack' },
    },
  },
}));
