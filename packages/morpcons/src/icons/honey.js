/** @mc-source  Honey: idle ↔ dripping — the lid melts into a honey cap and thick drips stretch down inside the pot. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob } from '../shapes.js';

// Cap outline: TL, TR, BR, then the lower edge right to left (long drip at x 15, short drip at x 8.5), BL.
const cap = (long, short) => blob([
  [5.5, 4.5, 0], [18.5, 4.5, 0], [18.5, 8, 0],
  [17, 8], [15, long], [13, 8],
  [10.5, 8], [8.5, short], [6.5, 8],
  [5.5, 8, 0],
]);

export default registerMorpCon(defineMorpCon({
  name: 'honey',
  title: 'Honey',
  category: 'food',
  tier: 'paid',
  tags: ['honey', 'jar', 'dipper', 'sweet', 'bee'],
  states: ['idle', 'dripping'],
  duration: 620,
  parts: {
    jar: { d: 'M 6.5 8 C 4 10 3.5 13 3.5 16.5 A 4.5 4.5 0 0 0 8 21 L 16 21 A 4.5 4.5 0 0 0 20.5 16.5 C 20.5 13 20 10 17.5 8' },
    cap: { d: cap(8, 8), dripping: { d: cap(14.5, 11.5) } },
  },
  transitions: {
    'idle>dripping': {
      cap: { span: 0.75, ease: 'outBack' },
    },
    'dripping>idle': {
      cap: { delay: 0.1, span: 0.8, ease: 'inOut' },
    },
  },
}));
