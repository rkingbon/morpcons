/** @mc-source  Home idle ↔ active — the house hops and its door fills in. */
import { defineMorpCon, registerMorpCon } from '../core.js';

const house = 'M 3 10 L 12 3 L 21 10 L 21 19 A 2 2 0 0 1 19 21 L 5 21 A 2 2 0 0 1 3 19 Z';
const door = 'M 9.5 21 L 9.5 15 A 1 1 0 0 1 10.5 14 L 13.5 14 A 1 1 0 0 1 14.5 15 L 14.5 21';

export default registerMorpCon(defineMorpCon({
  name: 'home',
  title: 'Home',
  category: 'navigation',
  tier: 'free',
  tags: ['home', 'house', 'start', 'main', 'dashboard', 'index', 'active'],
  states: ['idle', 'active'],
  duration: 480,
  parts: {
    house: { d: house, origin: [12, 21] },
    door: { d: door, origin: [12, 21], active: { fill: 1 } },
  },
  transitions: {
    'idle>active': {
      house: { hop: 2.2, ease: 'out' },
      door: { hop: 2.2, delay: 0, span: 1, ease: 'out' },
    },
    'active>idle': { door: { span: 0.6 } },
  },
}));
