/** @mc-source  Burger: apart ↔ stacked — patty, lettuce and bun drop onto the bottom bun one after another and squash together. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { poly, rect } from '../shapes.js';

const dome = (y, h) => `M 4 ${y} C 3.4 ${y} 3 ${y - 0.4} 3 ${y - 1} C 3 ${y - h} 7 ${y - h - 1.5} 12 ${y - h - 1.5} C 17 ${y - h - 1.5} 21 ${y - h} 21 ${y - 1} C 21 ${y - 0.4} 20.6 ${y} 20 ${y} Z`;
const zig = (y, a) => poly(...Array.from({ length: 10 }, (_, i) => [3 + i * 2, i % 2 ? y + a : y]));

export default registerMorpCon(defineMorpCon({
  name: 'burger',
  title: 'Burger',
  category: 'food',
  tier: 'free',
  tags: ['burger', 'hamburger', 'fast-food', 'meal', 'sandwich'],
  states: ['apart', 'stacked'],
  duration: 600,
  parts: {
    top: { d: dome(6.5, 3), stacked: { d: dome(9, 2.5) } },
    lettuce: { d: zig(9.5, 1.2), stacked: { d: zig(12, 1) } },
    patty: { d: rect(3, 13.5, 18, 2.5, 1.25), stacked: { d: rect(3, 16, 18, 1.5, 0.75) } },
    bottom: { d: rect(4, 19, 16, 2.5, 1.25), stacked: { d: rect(3.5, 20.5, 17, 1, 0.5) } },
  },
  transitions: {
    'apart>stacked': {
      patty: { span: 0.5, ease: 'in' },
      lettuce: { delay: 0.15, span: 0.5, ease: 'in' },
      top: { delay: 0.3, span: 0.7, ease: 'spring' },
      bottom: { delay: 0.35, span: 0.65, ease: 'spring' },
    },
    'stacked>apart': {
      top: { span: 0.7, ease: 'outBack' },
      lettuce: { delay: 0.1, span: 0.7, ease: 'outBack' },
      patty: { delay: 0.2, span: 0.7, ease: 'outBack' },
      bottom: { delay: 0.2, span: 0.6 },
    },
  },
}));
