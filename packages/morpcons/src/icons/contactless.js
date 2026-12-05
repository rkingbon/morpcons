/** @mc-source  Contactless: idle ↔ paid — the waves pulse outward from the card one after another, then fold away as a check draws in. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, poly, rect } from '../shapes.js';

const waves = [6, 9.5, 13];

export default registerMorpCon(defineMorpCon({
  name: 'contactless',
  title: 'Contactless',
  category: 'money',
  tier: 'free',
  tags: ['contactless', 'tap to pay', 'nfc', 'wave', 'payment'],
  states: ['idle', 'paid'],
  revert: { paid: 1800 },
  duration: 640,
  parts: {
    card: { d: rect(2.5, 5, 6.5, 14, 2), origin: [5.75, 12] },
    ...Object.fromEntries(waves.map((r, i) => [`w${i}`, { d: arc(5.5, 12, r, -38, 38), paid: { d: arc(5.5, 12, r + 1.5, -38, 38), draw: 0, opacity: 0 } }])),
    check: { d: poly([12, 12.3], [14.6, 14.9], [20, 9.4]), draw: 0, paid: { draw: 1 } },
  },
  transitions: {
    'idle>paid': {
      ...Object.fromEntries(waves.map((r, i) => [`w${i}`, { delay: i * 0.1, span: 0.4, ease: 'out' }])),
      card: { span: 0.4, pop: 0.06 },
      check: { delay: 0.45, span: 0.55, ease: 'out', pop: 0.15 },
    },
    'paid>idle': {
      check: { span: 0.35 },
      ...Object.fromEntries(waves.map((r, i) => [`w${i}`, { delay: 0.3 + i * 0.12, span: 0.45, ease: 'out' }])),
    },
  },
}));
