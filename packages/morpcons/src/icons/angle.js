/** @mc-source  Angle: acute ↔ obtuse — the upper ray swings outward around the vertex while the arc between the rays widens. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc as arcPath, line, polar } from '../shapes.js';

const V = [10, 16.5];
const L = 12;

export default registerMorpCon(defineMorpCon({
  name: 'angle',
  title: 'Angle',
  category: 'geometry',
  tier: 'paid',
  tags: ['angle', 'degrees', 'corner', 'arc', 'rotate'],
  states: ['acute', 'obtuse'],
  duration: 620,
  parts: {
    base: { d: line(...V, V[0] + L, V[1]), x: -3, obtuse: { x: 0 } },
    ray: { d: line(...V, ...polar(...V, L, -50)), origin: V, x: -3, obtuse: { rotate: -80, x: 0 } },
    sweep: { d: arcPath(...V, 5.5, -50, 0), x: -3, obtuse: { x: 0,  d: arcPath(...V, 5.5, -130, 0) } },
  },
  timing: {
    base: { span: 1, ease: 'outBack' },
    ray: { span: 1, ease: 'outBack' },
    sweep: { span: 1, ease: 'outBack' },
  },
}));
