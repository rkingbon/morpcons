/** @mc-source  Radius: radius ↔ diameter — the line from the centre to the rim extends back through the centre to the other side. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, polar } from '../shapes.js';

const R = 9.5;
const ANG = -35;
const rim = polar(12, 12, R, ANG);
const far = polar(12, 12, R, ANG + 180);

export default registerMorpCon(defineMorpCon({
  name: 'radius',
  title: 'Radius',
  category: 'geometry',
  tier: 'paid',
  tags: ['radius', 'diameter', 'circle', 'measure', 'centre'],
  states: ['radius', 'diameter'],
  duration: 620,
  parts: {
    ring: { d: circle(12, 12, R) },
    span: { d: line(12, 12, ...rim), diameter: { d: line(...far, ...rim) } },
    centre: { d: circle(12, 12, 1.1), origin: [12, 12], fill: 1, diameter: { scale: 0.6 } },
  },
  timing: {
    span: { span: 0.8, ease: 'outBack' },
    centre: { span: 0.6, pop: 0.2 },
  },
}));
