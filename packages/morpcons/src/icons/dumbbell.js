/** @mc-source  Dumbbell: idle ↔ lifting — the tilted dumbbell rises in a short arc and levels out at the top. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { rect } from '../shapes.js';

const KEYS = ['bar', 'plateL', 'plateR'];
const all = (t) => Object.fromEntries(KEYS.map((k) => [k, t]));

export default registerMorpCon(defineMorpCon({
  name: 'dumbbell',
  title: 'Dumbbell',
  category: 'fitness',
  tier: 'free',
  tags: ['dumbbell', 'weights', 'gym', 'workout', 'strength'],
  states: ['idle', 'lifting'],
  duration: 560,
  parts: {
    bar: { d: 'M 2.5 12 L 5 12 M 8 12 L 16 12 M 19 12 L 21.5 12', rotate: -28, y: 1.5, lifting: { rotate: 0, y: -1 } },
    plateL: { d: rect(5, 7, 3, 10, 1.2), rotate: -28, y: 1.5, lifting: { rotate: 0, y: -1 } },
    plateR: { d: rect(16, 7, 3, 10, 1.2), rotate: -28, y: 1.5, lifting: { rotate: 0, y: -1 } },
  },
  loops: {
    lifting: (t) => all({ y: -0.6 * Math.sin(t / 320) }),
  },
  transitions: {
    'idle>lifting': all({ ease: 'outBack', hop: 2 }),
    'lifting>idle': all({ ease: 'inOut' }),
  },
}));
