/** @mc-source  Taco: empty ↔ filled — lettuce and filling bumps pop up out of the folded shell's opening. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, circle } from '../shapes.js';

const tilt = { origin: [12, 13], rotate: -14 };
const lettuce = (a) => blob([[4.5, 11, 0], [6.5, 11 - 3 * a], [9, 11 - 0.8 * a], [11.5, 11 - 3.4 * a], [14, 11 - 0.8 * a], [16.5, 11 - 3 * a], [19.5, 11, 0]], { closed: false });

export default registerMorpCon(defineMorpCon({
  name: 'taco',
  title: 'Taco',
  category: 'food',
  tier: 'paid',
  tags: ['taco', 'mexican', 'tortilla', 'street-food', 'meal'],
  states: ['empty', 'filled'],
  duration: 560,
  parts: {
    shell: { d: 'M 2.5 11 C 3.5 20.5 20.5 20.5 21.5 11 C 17 13.5 7 13.5 2.5 11 Z', ...tilt },
    filling: { d: lettuce(0), opacity: 0, ...tilt, filled: { d: lettuce(1), opacity: 1 } },
    tomato: { d: circle(12, 8, 1.1), fill: 1, scale: 0, origin: [12, 12], rotate: -10, filled: { scale: 1 } },
  },
  transitions: {
    'empty>filled': {
      filling: { span: 0.7, ease: 'outBack' },
      tomato: { delay: 0.4, span: 0.55, ease: 'outBack' },
    },
    'filled>empty': {
      tomato: { span: 0.4 },
      filling: { delay: 0.15, span: 0.7, ease: 'inOut' },
    },
  },
}));
