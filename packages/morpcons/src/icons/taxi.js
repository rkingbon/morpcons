/** @mc-source  Taxi: busy ↔ available — the roof sign lights up with a pop and a small check flashes beside it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, poly, rect } from '../shapes.js';

// Side view facing right, rear at x 4, roof y 9, ground y 18.
const o = 4, g = 18;
const body =
  `M ${o + 14.5} ${g} L ${o + 15} ${g} C ${o + 15.6} ${g} ${o + 16} ${g - 0.4} ${o + 16} ${g - 1} L ${o + 16} ${g - 3.7} ` +
  `C ${o + 16} ${g - 4.6} ${o + 15.4} ${g - 5.3} ${o + 14.6} ${g - 5.5} L ${o + 12.2} ${g - 6.2} L ${o + 10} ${g - 9} ` +
  `C ${o + 9.6} ${g - 9.6} ${o + 9} ${g - 10} ${o + 8.2} ${g - 10} L ${o + 4} ${g - 10} C ${o + 3.3} ${g - 10} ${o + 2.8} ${g - 9.6} ${o + 2.5} ${g - 9} ` +
  `L ${o + 1.2} ${g - 6.2} C ${o + 0.5} ${g - 5.7} ${o} ${g - 4.8} ${o} ${g - 3.8} L ${o} ${g - 1} C ${o} ${g - 0.4} ${o + 0.4} ${g} ${o + 1} ${g} L ${o + 2} ${g}`;

export default registerMorpCon(defineMorpCon({
  name: 'taxi',
  title: 'Taxi',
  category: 'vehicles',
  tier: 'free',
  tags: ['taxi', 'cab', 'ride', 'hail', 'available'],
  states: ['busy', 'available'],
  duration: 520,
  parts: {
    body: { d: body },
    sill: { d: line(o + 6, g, o + 10.5, g) },
    rear: { d: circle(o + 4, g, 2) },
    front: { d: circle(o + 12.5, g, 2) },
    sign: { d: rect(8.5, 3, 6, 2.5, 1), origin: [11.5, 5.5], available: { fill: 1 } },
    rayL: { d: line(5.5, 4.2, 5.5, 4.2), opacity: 0, available: { d: line(4, 3, 6, 4.5), opacity: 1 } },
    rayR: { d: line(17.5, 4.2, 17.5, 4.2), opacity: 0, available: { d: line(19, 3, 17, 4.5), opacity: 1 } },
    check: { d: poly([17.5, 8.5], [19, 10], [21.5, 7]), draw: 0, available: { draw: 1 } },
  },
  transitions: {
    'busy>available': {
      sign: { span: 0.5, pop: 0.25, ease: 'out' },
      rayL: { delay: 0.25, span: 0.5, ease: 'out' }, rayR: { delay: 0.25, span: 0.5, ease: 'out' },
      check: { delay: 0.45, span: 0.55, ease: 'out' },
    },
    'available>busy': { check: { span: 0.4 }, rayL: { span: 0.4 }, rayR: { span: 0.4 }, sign: { delay: 0.3, span: 0.7 } },
  },
}));
