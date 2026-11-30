/** @mc-source  Airplane mode off ↔ on — the plane tilts into a takeoff, hops and fills. */
import { defineMorpCon, registerMorpCon } from '../core.js';

const plane =
  'M 12 2.5 C 13.2 2.5 14 3.6 14 5 L 14 9.5 L 21 13.5 L 21 15.5 L 14 13.5 L 14 17.5 L 16.5 19.5 L 16.5 21 L 12 20 ' +
  'L 7.5 21 L 7.5 19.5 L 10 17.5 L 10 13.5 L 3 15.5 L 3 13.5 L 10 9.5 L 10 5 C 10 3.6 10.8 2.5 12 2.5 Z';

export default registerMorpCon(defineMorpCon({
  name: 'airplane',
  title: 'Airplane Mode',
  category: 'vehicles',
  tier: 'paid',
  tags: ['airplane', 'airplane mode', 'flight', 'plane', 'offline', 'travel', 'on', 'off'],
  states: ['off', 'on'],
  duration: 560,
  parts: {
    plane: { d: plane, on: { rotate: 45, scale: 0.92, fill: 1 } },
  },
  transitions: {
    'off>on': { plane: { ease: 'outBack', hop: 2.5 } },
    'on>off': { plane: { ease: 'inOut' } },
  },
}));
