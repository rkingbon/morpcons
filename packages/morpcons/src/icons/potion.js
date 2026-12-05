/** @mc-source  Potion: full ↔ empty — the liquid drains to the bottom of the flask and a bubble rises to the neck and pops. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line } from '../shapes.js';

const flask = 'M 10.5 3.5 L 10.5 8.6 C 7.2 9.8 5 12.4 5 15.4 C 5 19 8 21.5 12 21.5 C 16 21.5 19 19 19 15.4 C 19 12.4 16.8 9.8 13.5 8.6 L 13.5 3.5';
const liquid = (top) => `M 7.4 ${top} C 9.2 ${top - 1} 10.4 ${top + 1} 12 ${top} C 13.6 ${top - 1} 14.8 ${top + 1} 16.6 ${top} C 16.6 17.2 15 19.4 12 19.4 C 9 19.4 7.4 17.2 7.4 ${top} Z`;

export default registerMorpCon(defineMorpCon({
  name: 'potion',
  title: 'Potion',
  category: 'games',
  tier: 'paid',
  tags: ['potion', 'elixir', 'magic', 'health', 'rpg'],
  states: ['full', 'empty'],
  duration: 620,
  parts: {
    flask: { d: flask },
    cork: { d: line(9.5, 2.5, 14.5, 2.5) },
    liquid: { d: liquid(14.2), fill: 1, empty: { d: liquid(18.6), opacity: 0 } },
    bubble: { d: circle(13.6, 11.6, 0.9), origin: [12, 5.6], empty: { d: circle(12, 5.6, 0.9), opacity: 0, scale: 2.2 } },
  },
  transitions: {
    'full>empty': {
      liquid: { span: 0.8, ease: 'inOut' },
      bubble: { delay: 0.2, span: 0.8, ease: 'in' },
    },
    'empty>full': { liquid: { span: 0.8, ease: 'out' }, bubble: { delay: 0.6, span: 0.4, ease: 'out' } },
  },
}));
