/** @mc-source  Water Wheel: idle ↔ turning — water pours from the chute onto the paddles and the wheel rotates a quarter turn. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, polar, poly } from '../shapes.js';

const C = [11, 12];
const R = 5.2;
const seg = (r0, r1, a) => {
  const [x0, y0] = polar(C[0], C[1], r0, a);
  const [x1, y1] = polar(C[0], C[1], r1, a);
  return `M ${x0} ${y0} L ${x1} ${y1}`;
};
const spokes = [0, 90, 180, 270].map((a) => seg(0, R, a)).join(' ');
const paddles = Array.from({ length: 8 }, (_, i) => seg(R, R + 2.3, i * 45 + 22.5)).join(' ');

export default registerMorpCon(defineMorpCon({
  name: 'water-wheel',
  title: 'Water Wheel',
  category: 'ecology',
  tier: 'paid',
  tags: ['water', 'wheel', 'hydro', 'hydropower', 'mill', 'renewable'],
  states: ['idle', 'turning'],
  duration: 900,
  parts: {
    rim: { d: circle(C[0], C[1], R) },
    wheel: { d: `${spokes} ${paddles}`, origin: C, turning: { rotate: 90 } },
    chute: { d: poly([21.5, 2.5], [21.5, 4], [15.5, 4]) },
    stream: { d: 'M 15.5 4 C 14.7 4 14.5 4.8 14.5 6.6', draw: 0, turning: { draw: 1 } },
    water: { d: 'M 2 20.5 Q 4.5 19 7 20.5 T 12 20.5 T 17 20.5 T 22 20.5' },
  },
  loops: {
    turning: (t) => ({ wheel: { rotate: 90 + ((t * 0.04) % 90) } }),
  },
  transitions: {
    'idle>turning': { stream: { span: 0.35, ease: 'in' }, wheel: { delay: 0.25, span: 0.75, ease: 'inOut' } },
    'turning>idle': { stream: { span: 0.35 }, wheel: { delay: 0.1, span: 0.8, ease: 'out' } },
  },
}));
