/** @mc-source  Gas Cylinder: full ↔ empty — the gauge needle swings down and the gas level drops inside the tank. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, polygon } from '../shapes.js';

const level = (y) => polygon([6, y], [15, y], [15, 21], [6, 21]);

export default registerMorpCon(defineMorpCon({
  name: 'gas-cylinder',
  title: 'Gas Cylinder',
  category: 'lab',
  tier: 'paid',
  tags: ['gas', 'cylinder', 'tank', 'oxygen', 'pressure'],
  states: ['full', 'empty'],
  duration: 560,
  parts: {
    tank: { d: 'M 6 21 L 6 11.5 C 6 9 8 7.5 10.5 7.5 C 13 7.5 15 9 15 11.5 L 15 21 Z' },
    gas: { d: level(13), fill: 0.3, empty: { d: level(20) } },
    stem: { d: line(10.5, 7.5, 10.5, 4.5) },
    wheel: { d: line(8, 4, 13, 4) },
    gauge: { d: circle(18, 6, 3) },
    needle: { d: line(18, 6, 18, 4.3), origin: [18, 6], rotate: 50, empty: { rotate: -50 } },
  },
  transitions: {
    'full>empty': {
      needle: { span: 0.85, ease: 'inOut' },
      gas: { span: 0.9, ease: 'inOut' },
    },
    'empty>full': {
      needle: { span: 0.9, ease: 'outBack' },
      gas: { span: 0.9, ease: 'inOut' },
    },
  },
}));
