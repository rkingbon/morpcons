/** @mc-source  Car Wash: idle ↔ washing — droplets rain from the arch onto the car while the side brushes roll up and jiggle. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly, rect } from '../shapes.js';

const arch = 'M 3 21 L 3 8 C 3 5.2 5.2 3 8 3 L 16 3 C 18.8 3 21 5.2 21 8 L 21 21';
const drops = [[9, 6.5], [12, 7.5], [15, 6.5]];

export default registerMorpCon(defineMorpCon({
  name: 'car-wash',
  title: 'Car Wash',
  category: 'vehicles',
  tier: 'paid',
  tags: ['car', 'wash', 'clean', 'bay', 'detailing'],
  states: ['idle', 'washing'],
  duration: 560,
  parts: {
    arch: { d: arch },
    roof: { d: poly([8.5, 15], [9.6, 12], [14.4, 12], [15.5, 15]) },
    car: { d: rect(7.5, 15, 9, 4.5, 1.5) },
    brushL: { d: line(5.75, 11, 5.75, 19), origin: [5.75, 19], opacity: 0, scale: 0.4, washing: { opacity: 1, scale: 1 } },
    brushR: { d: line(18.25, 11, 18.25, 19), origin: [18.25, 19], opacity: 0, scale: 0.4, washing: { opacity: 1, scale: 1 } },
    ...Object.fromEntries(drops.map(([x, y], i) => [`d${i}`, { d: line(x, y, x, y + 1.5), opacity: 0, washing: { opacity: 1 } }])),
  },
  loops: {
    washing: (t) => {
      const out = {
        brushL: { y: 0.5 * Math.sin(t / 90) },
        brushR: { y: 0.5 * Math.sin(t / 90 + 1.6) },
      };
      drops.forEach((_, i) => {
        const p = (t / 700 + i * 0.37) % 1;
        out[`d${i}`] = { y: 2.5 * p, opacity: Math.sin(p * Math.PI) };
      });
      return out;
    },
  },
  transitions: {
    'idle>washing': {
      brushL: { span: 0.6, ease: 'outBack' }, brushR: { delay: 0.1, span: 0.6, ease: 'outBack' },
      d0: { delay: 0.3, span: 0.5 }, d1: { delay: 0.4, span: 0.5 }, d2: { delay: 0.5, span: 0.5 },
    },
    'washing>idle': { d0: { span: 0.3 }, d1: { span: 0.3 }, d2: { span: 0.3 }, brushL: { delay: 0.2, span: 0.6 }, brushR: { delay: 0.2, span: 0.6 } },
  },
}));
