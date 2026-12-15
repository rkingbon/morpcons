/** @mc-source  Reset: idle → reset — the ring arrow sweeps back counterclockwise until its head reaches the start dot. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, circle, poly, polar } from '../shapes.js';

const R = 8;
const head = ([x, y], deg, s = 3) => {
  const r = (deg * Math.PI) / 180;
  const bx = x - Math.cos(r) * s, by = y - Math.sin(r) * s;
  const nx = -Math.sin(r) * s, ny = Math.cos(r) * s;
  return poly([bx + nx, by + ny], [x, y], [bx - nx, by - ny]);
};
// counterclockwise arrow: the head sits on the arc's start angle and points against the clockwise direction
const ring = (a) => arc(12, 12, R, a, 240);
const tip = (a) => head(polar(12, 12, R, a), a - 90);

export default registerMorpCon(defineMorpCon({
  name: 'reset',
  title: 'Reset',
  category: 'pointers',
  tier: 'paid',
  tags: ['reset', 'restart', 'default', 'start over', 'clear', 'initial'],
  states: ['idle', 'reset'],
  duration: 560,
  revert: { reset: 1600 },
  parts: {
    ring: { d: ring(-15), reset: { d: ring(-62) } },
    head: { d: tip(-15), reset: { d: tip(-62) } },
    dot: { d: circle(12, 4, 1), fill: 1, origin: [12, 4] },
  },
  transitions: {
    'idle>reset': {
      ring: { span: 0.75, ease: 'out' },
      head: { span: 0.75, ease: 'out' },
      dot: { delay: 0.6, span: 0.4, pop: 0.35 },
    },
    'reset>idle': { ring: { ease: 'inOut' }, head: { ease: 'inOut' } },
  },
}));
