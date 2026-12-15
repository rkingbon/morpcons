/** @mc-source  Avoid Tolls: off ↔ on — a slash draws across the coin on the road sign. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, rect } from '../shapes.js';

const slash = line(5.5, 5.5, 18.5, 18.5);
const dollar = 'M 13.7 10.3 C 13.1 9.5 10.4 9.4 10.4 11 C 10.4 12.6 13.6 11.5 13.6 13.1 C 13.6 14.6 10.9 14.5 10.3 13.7 M 12 8.6 L 12 15.4';

export default registerMorpCon(defineMorpCon({
  name: 'avoid-tolls',
  title: 'Avoid Tolls',
  category: 'maps',
  tier: 'paid',
  tags: ['avoid', 'tolls', 'toll', 'road', 'route', 'options'],
  states: ['off', 'on'],
  duration: 480,
  parts: {
    gap: { role: 'mask', d: slash, maskWidth: 2.4, draw: 0, on: { draw: 1 } },
    sign: { d: rect(3, 3, 18, 18, 4) },
    coin: { d: circle(12, 12, 5), mask: 'gap' },
    sym: { d: dollar, mask: 'gap' },
    slash: { d: slash, draw: 0, on: { draw: 1 } },
  },
  transitions: {
    'off>on': { slash: { ease: 'out' }, gap: { ease: 'out' }, coin: { span: 0.5, wiggle: 8 } },
    'on>off': { slash: { ease: 'in' }, gap: { ease: 'in' } },
  },
}));
