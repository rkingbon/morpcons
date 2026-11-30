/** @mc-source  Cake: lit → blown — the flames lean over and go out, leaving curls of smoke. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, line, rect } from '../shapes.js';

const flame = (x) => blob([[x, 2.8, 0], [x + 1.5, 5.4], [x, 7.2], [x - 1.5, 5.4]]);
const smoke = (x) => blob([[x, 7], [x + 1.1, 5.4], [x - 0.6, 3.8], [x + 0.6, 2.2]], { closed: false });
const flick = (t, ph) => ({ rotate: 5 * Math.sin(t / 140 + ph), scale: 1 + 0.06 * Math.sin(t / 95 + ph) });

export default registerMorpCon(defineMorpCon({
  name: 'cake-candles',
  title: 'Cake Candles Blown',
  category: 'lifestyle',
  tier: 'paid',
  tags: ['cake', 'birthday', 'candles', 'party', 'celebration', 'anniversary', 'wish', 'blow out'],
  states: ['lit', 'blown'],
  duration: 680,
  parts: {
    cake: { d: rect(4, 12.6, 16, 8, 2.2) },
    icing: { d: blob([[4.4, 15.8], [6.7, 17.4], [9.3, 15.8], [12, 17.4], [14.7, 15.8], [17.3, 17.4], [19.6, 15.8]], { closed: false }) },
    wickL: { d: line(9, 12.6, 9, 9.4) },
    wickR: { d: line(15, 12.6, 15, 9.4) },
    flameL: { d: flame(9), origin: [9, 7.4], blown: { x: 1.6, rotate: 40, scale: 0, opacity: 0 } },
    flameR: { d: flame(15), origin: [15, 7.4], blown: { x: 1.6, rotate: 40, scale: 0, opacity: 0 } },
    smokeL: { d: smoke(9), draw: 0, opacity: 0, blown: { draw: 1, opacity: 1 } },
    smokeR: { d: smoke(15), draw: 0, opacity: 0, blown: { draw: 1, opacity: 1 } },
  },
  transitions: {
    'lit>blown': {
      flameL: { span: 0.45, ease: 'in' },
      flameR: { delay: 0.08, span: 0.45, ease: 'in' },
      smokeL: { delay: 0.4, span: 0.6, ease: 'out' },
      smokeR: { delay: 0.48, span: 0.52, ease: 'out' },
    },
    'blown>lit': {
      smokeL: { span: 0.3 },
      smokeR: { span: 0.3 },
      flameL: { delay: 0.3, span: 0.6, ease: 'outBack' },
      flameR: { delay: 0.4, span: 0.6, ease: 'outBack' },
    },
  },
  loops: {
    lit: (t) => ({ flameL: flick(t, 0), flameR: flick(t, 2.1) }),
  },
}));
