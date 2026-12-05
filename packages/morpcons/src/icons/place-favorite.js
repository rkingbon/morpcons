/** @mc-source  Favorite Place: idle ↔ saved — the heart inside the pin fills with a small pop. */
import { defineMorpCon, registerMorpCon } from '../core.js';

const pin = 'M 12 21.5 C 9.5 19.2 5 14.8 5 9.5 A 7 7 0 0 1 19 9.5 C 19 14.8 14.5 19.2 12 21.5 Z';
const BIG =
  'M 12 20 C 12 20 3 14.6 3 8.6 C 3 5.6 5.4 3.6 8 3.6 C 9.8 3.6 11.2 4.6 12 6 C 12.8 4.6 14.2 3.6 16 3.6 C 18.6 3.6 21 5.6 21 8.6 C 21 14.6 12 20 12 20 Z';
// the Like heart, scaled into the pin's head
const S = 0.3;
let k = 0;
const heart = BIG.replace(/-?\d+(\.\d+)?/g, (n) => {
  const v = parseFloat(n);
  const out = k++ % 2 === 0 ? 12 + (v - 12) * S : 9.8 + (v - 11.8) * S;
  return String(Math.round(out * 1000) / 1000);
});

export default registerMorpCon(defineMorpCon({
  name: 'place-favorite',
  title: 'Favorite Place',
  category: 'maps',
  tier: 'paid',
  tags: ['favorite', 'place', 'saved', 'spot', 'heart'],
  states: ['idle', 'saved'],
  duration: 480,
  parts: {
    pin: { d: pin, origin: [12, 21.5] },
    heart: { d: heart, origin: [12, 9.8], saved: { fill: 1 } },
  },
  transitions: {
    'idle>saved': { heart: { pop: 0.45, ease: 'out' }, pin: { delay: 0.1, span: 0.6, hop: 0.8 } },
    'saved>idle': { heart: { span: 0.6 } },
  },
}));
