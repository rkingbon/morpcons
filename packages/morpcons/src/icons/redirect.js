/** @mc-source  Redirect: idle ↔ redirected — the straight arrow bends partway along and curves off upward, the head turning with it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { poly } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'redirect',
  title: 'Redirect',
  category: 'pointers',
  tier: 'paid',
  tags: ['redirect', 'reroute', 'forward', 'divert', 'curve', 'arrow'],
  states: ['idle', 'redirected'],
  duration: 560,
  parts: {
    path: { d: 'M 3 12 L 9 12 C 13 12 16 12 20 12', redirected: { d: 'M 3 17.5 L 8 17.5 C 14 17.5 17 14 17 6.5' } },
    head: { d: poly([16, 8], [20, 12], [16, 16]), redirected: { d: poly([13, 10.5], [17, 6.5], [21, 10.5]) } },
  },
  transitions: {
    'idle>redirected': { path: { ease: 'outBack' }, head: { ease: 'outBack' } },
    'redirected>idle': { path: { ease: 'inOut' }, head: { ease: 'inOut' } },
  },
}));
