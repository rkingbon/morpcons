/** @mc-source  Arrival: en-route ↔ arrived — the clock face in the pin sweeps to full and turns into a check. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, poly } from '../shapes.js';

const pin = 'M 12 21.2 C 9.6 19.1 5.2 15.1 5.2 9.6 A 6.8 6.8 0 0 1 18.8 9.6 C 18.8 15.1 14.4 19.1 12 21.2 Z';
const C = [12, 9.6];

export default registerMorpCon(defineMorpCon({
  name: 'arrival',
  title: 'Arrival',
  category: 'maps',
  tier: 'paid',
  tags: ['arrival', 'eta', 'destination', 'time', 'arrive'],
  states: ['en-route', 'arrived'],
  duration: 650,
  parts: {
    pin: { d: pin, origin: [12, 21.2] },
    face: { d: arc(C[0], C[1], 3.7, -90, 270), origin: C, arrived: { opacity: 0, scale: 1.35 } },
    hands: { d: poly([12, 7.8], [12, 9.6], [13.4, 10.4]), arrived: { d: poly([10.1, 9.8], [11.5, 11.2], [14.2, 8.3]) } },
  },
  transitions: {
    'en-route>arrived': {
      face: { delay: 0.1, span: 0.6, ease: 'out' },
      hands: { span: 0.7, ease: 'outBack' },
      pin: { delay: 0.6, span: 0.4, hop: 1.2 },
    },
    'arrived>en-route': { hands: { span: 0.5 }, face: { delay: 0.3, span: 0.7, ease: 'outBack' } },
  },
}));
