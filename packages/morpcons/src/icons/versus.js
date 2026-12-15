/** @mc-source  Versus: idle → fight — the V and S lean in and slam together while impact sparks flash between them. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly } from '../shapes.js';

const S = 'M 20.5 8.5 C 19.6 6.6 15 6.4 14.6 9.1 C 14.2 11.8 20.8 11.4 20.8 14.8 C 20.8 18.2 15.4 18.2 14 16';
const sparks = [[[12, 2.5], [12, 4.5]], [[8.8, 3.6], [9.8, 5]], [[15.2, 3.6], [14.2, 5]], [[12, 19.5], [12, 21.5]]];

export default registerMorpCon(defineMorpCon({
  name: 'versus',
  title: 'Versus',
  category: 'games',
  tier: 'paid',
  tags: ['versus', 'vs', 'battle', 'match', 'duel'],
  states: ['idle', 'fight'],
  duration: 520,
  parts: {
    v: { d: poly([3, 7], [6.5, 17.5], [10, 7]), origin: [6.5, 12], fight: { x: 1, rotate: 8 } },
    s: { d: S, origin: [17.5, 12], fight: { x: -1, rotate: 8 } },
    ...Object.fromEntries(sparks.map(([a, b], i) => [`k${i}`, { d: line(...a, ...b), draw: 0, fight: { draw: 1 } }])),
  },
  transitions: {
    'idle>fight': {
      v: { span: 0.5, ease: 'in', shake: 0 }, s: { span: 0.5, ease: 'in' },
      ...Object.fromEntries(sparks.map((_, i) => [`k${i}`, { delay: 0.45, span: 0.4, ease: 'out' }])),
    },
    'fight>idle': { ...Object.fromEntries(sparks.map((_, i) => [`k${i}`, { span: 0.3 }])), v: { delay: 0.2, span: 0.6, ease: 'outBack' }, s: { delay: 0.2, span: 0.6, ease: 'outBack' } },
  },
}));
