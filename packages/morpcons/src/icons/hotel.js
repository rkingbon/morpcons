/** @mc-source  Hotel: vacant ↔ booked — the dark room windows light up floor by floor and a check pops onto the rooftop sign. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, poly, rect } from '../shapes.js';

const lit = (x, y) => ({ d: circle(x, y, 0.35), fill: 1, opacity: 0.25, booked: { opacity: 1 } });

export default registerMorpCon(defineMorpCon({
  name: 'hotel',
  title: 'Hotel',
  category: 'trips',
  tier: 'free',
  tags: ['hotel', 'stay', 'lodging', 'booking', 'room'],
  states: ['vacant', 'booked'],
  duration: 620,
  parts: {
    sign: { d: rect(7, 2.5, 10, 4.5, 1.5), origin: [12, 4.75] },
    dash: { d: line(10, 4.75, 14, 4.75), booked: { d: line(12, 4.75, 12, 4.75), opacity: 0 } },
    check: { d: poly([10.3, 4.9], [11.5, 5.9], [13.7, 3.7]), draw: 0, booked: { draw: 1 } },
    building: { d: rect(3.5, 9, 17, 12, 2) },
    door: { d: poly([10.5, 21], [10.5, 17], [13.5, 17], [13.5, 21]) },
    a1: lit(7, 12.5), a2: lit(12, 12.5), a3: lit(17, 12.5),
    b1: lit(7, 17), b3: lit(17, 17),
  },
  transitions: {
    'vacant>booked': {
      b1: { span: 0.2 }, b3: { delay: 0.08, span: 0.2 },
      a1: { delay: 0.16, span: 0.2 }, a2: { delay: 0.24, span: 0.2 }, a3: { delay: 0.32, span: 0.2 },
      dash: { delay: 0.35, span: 0.2 },
      check: { delay: 0.5, span: 0.5, ease: 'out' },
      sign: { delay: 0.5, span: 0.5, pop: 0.12 },
    },
    'booked>vacant': {
      check: { span: 0.4 }, dash: { delay: 0.3, span: 0.5 },
      a1: { span: 0.5 }, a2: { span: 0.5 }, a3: { span: 0.5 }, b1: { span: 0.5 }, b3: { span: 0.5 },
    },
  },
}));
