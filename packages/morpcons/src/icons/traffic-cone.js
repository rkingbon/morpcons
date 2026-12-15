/** @mc-source  Traffic Cone: idle ↔ blinking — the lamp on top of the cone lights up and flashes, rays pulsing either side. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, poly, rect } from '../shapes.js';

const TOP = 8;
const BOT = 18;
const xL = (y) => 10.5 - (3 * (y - TOP)) / (BOT - TOP);
const stripe = (y) => line(xL(y), y, 24 - xL(y), y);

export default registerMorpCon(defineMorpCon({
  name: 'traffic-cone',
  title: 'Traffic Cone',
  category: 'workshop',
  tier: 'paid',
  tags: ['cone', 'traffic', 'roadworks', 'construction'],
  states: ['idle', 'blinking'],
  duration: 480,
  parts: {
    cone: { d: poly([7.5, BOT], [10.5, TOP], [13.5, TOP], [16.5, BOT]) },
    base: { d: rect(4, BOT, 16, 3, 1) },
    s1: { d: stripe(11.5) },
    s2: { d: stripe(15) },
    lamp: { d: circle(12, 5, 1.2), origin: [12, 5], blinking: { fill: 1 } },
    rayL: { d: line(8.5, 5, 8.5, 5), opacity: 0, blinking: { d: line(6.5, 4.5, 8.5, 5), opacity: 1 } },
    rayR: { d: line(15.5, 5, 15.5, 5), opacity: 0, blinking: { d: line(17.5, 4.5, 15.5, 5), opacity: 1 } },
  },
  loops: {
    blinking: (t) => {
      const on = Math.max(0, Math.sin(t / 110));
      return { lamp: { opacity: 0.35 + 0.65 * on }, rayL: { opacity: on }, rayR: { opacity: on } };
    },
  },
  transitions: {
    'idle>blinking': { lamp: { span: 0.4, pop: 0.5 }, rayL: { delay: 0.3, span: 0.5, ease: 'out' }, rayR: { delay: 0.3, span: 0.5, ease: 'out' } },
    'blinking>idle': { rayL: { span: 0.4 }, rayR: { span: 0.4 }, lamp: { delay: 0.3, span: 0.5 } },
  },
}));
