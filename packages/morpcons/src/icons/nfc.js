/** @mc-source  NFC: idle → tapping — the card tips forward and the waves ripple outward. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, rect } from '../shapes.js';

const C = [9, 12];
const waves = { w1: 5.5, w2: 8.5, w3: 11.5 };
const parts = {
  card: { d: rect(3, 4, 7, 16, 2), origin: [6.5, 20], tapping: { rotate: 10 } },
};
for (const [k, r] of Object.entries(waves)) {
  parts[k] = { d: arc(C[0], C[1], r, -38, 38), origin: C, tapping: { d: arc(C[0], C[1], r, -38, 38) } };
}
const keys = Object.keys(waves);

export default registerMorpCon(defineMorpCon({
  name: 'nfc',
  title: 'NFC',
  category: 'networks',
  tier: 'free',
  tags: ['nfc', 'tap', 'contactless', 'pay', 'near field', 'rfid'],
  states: ['idle', 'tapping'],
  duration: 480,
  parts,
  loops: {
    // a brightness ripple travelling outward from the card
    tapping: (t) => {
      const out = {};
      keys.forEach((k, i) => {
        const v = Math.pow(Math.max(0, Math.cos(2 * Math.PI * (t / 1100 - i * 0.22))), 2);
        out[k] = { opacity: 0.35 + 0.65 * v };
      });
      return out;
    },
  },
  transitions: {
    'idle>tapping': {
      card: { span: 0.6, ease: 'outBack' },
      ...Object.fromEntries(keys.map((k, i) => [k, { delay: 0.25 + i * 0.12, span: 0.5, pop: 0.08 }])),
    },
    'tapping>idle': { card: { span: 0.7, ease: 'out' } },
  },
}));
