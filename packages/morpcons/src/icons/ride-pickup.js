/** @mc-source  Ride Pickup: waiting ↔ arrived — a car dot slides along the street up to the person marker. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line } from '../shapes.js';

const CAR = [5.5, 18.5];
const HERE = [17, 18.5];

export default registerMorpCon(defineMorpCon({
  name: 'ride-pickup',
  title: 'Ride Pickup',
  category: 'maps',
  tier: 'paid',
  tags: ['pickup', 'ride', 'share', 'meet', 'driver'],
  states: ['waiting', 'arrived'],
  duration: 700,
  parts: {
    street: { d: line(3, 18.5, 21, 18.5) },
    head: { d: circle(17, 6.2, 2.4), origin: [17, 13] },
    body: { d: 'M 13 13.6 C 13 9.6 21 9.6 21 13.6', origin: [17, 13] },
    car: { d: circle(CAR[0], CAR[1], 2.2), origin: CAR, fill: 1, arrived: { x: HERE[0] - CAR[0] } },
    ring: { d: circle(HERE[0], HERE[1], 2.2), origin: HERE, opacity: 0, arrived: { opacity: 0, scale: 1.8 } },
  },
  transitions: {
    'waiting>arrived': {
      car: { span: 0.75, ease: 'inOut' },
      ring: { delay: 0.7, span: 0.3, flash: 1, ease: 'out' },
      head: { delay: 0.7, span: 0.3, hop: 1.2 }, body: { delay: 0.7, span: 0.3, hop: 1.2 },
    },
    'arrived>waiting': { car: { span: 0.8, ease: 'inOut' } },
  },
  loops: {
    waiting: (t) => ({ car: { x: 0.8 * Math.sin(t / 260) } }),
  },
}));
