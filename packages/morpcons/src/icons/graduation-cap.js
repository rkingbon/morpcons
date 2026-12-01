/** @mc-source  Graduation Cap: idle ↔ tossed — the mortarboard flies up with a flutter and hangs tilted and the tassel swings. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { poly, polygon } from '../shapes.js';

const O = [12, 11];
const cap = (tossed) => ({ origin: O, tossed: { rotate: tossed.r, y: tossed.y } });

export default registerMorpCon(defineMorpCon({
  name: 'graduation-cap',
  title: 'Graduation Cap',
  category: 'learning',
  tier: 'free',
  tags: ['graduation', 'cap', 'degree', 'graduate', 'education'],
  states: ['idle', 'tossed'],
  duration: 640,
  parts: {
    board: { d: polygon([2, 9.5], [12, 4.5], [22, 9.5], [12, 14.5]), ...cap({ r: -12, y: -3 }) },
    skull: { d: 'M 6 12.5 L 6 16 C 6 17.6 8.7 19 12 19 C 15.3 19 18 17.6 18 16 L 18 12.5', ...cap({ r: -12, y: -3 }) },
    tassel: {
      d: poly([21, 10], [21, 13], [21, 15.5]),
      ...cap({ r: -12, y: -3 }),
      tossed: { d: poly([21, 10], [20.2, 12.8], [18.6, 15]), rotate: -12, y: -3 },
    },
  },
  transitions: {
    'idle>tossed': {
      board: { ease: 'outBack', wiggle: 8 },
      skull: { ease: 'outBack', wiggle: 8 },
      tassel: { ease: 'spring', wiggle: 8 },
    },
    'tossed>idle': {
      board: { delay: 0.1, span: 0.9, ease: 'inOut' },
      skull: { delay: 0.1, span: 0.9, ease: 'inOut' },
      tassel: { delay: 0.1, span: 0.9, ease: 'spring' },
    },
  },
}));
