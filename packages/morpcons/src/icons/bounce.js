/** @mc-source  Bounce: idle → bounced — the falling arrow hits the floor and a second leg rebounds up and away. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly } from '../shapes.js';

const head = ([x, y], deg, s = 3) => {
  const r = (deg * Math.PI) / 180;
  const bx = x - Math.cos(r) * s, by = y - Math.sin(r) * s;
  const nx = -Math.sin(r) * s, ny = Math.cos(r) * s;
  return poly([bx + nx, by + ny], [x, y], [bx - nx, by - ny]);
};
const A = [4.5, 4];
const V = [11, 16.5];
const B = [19.5, 6];
const deg = (p, q) => (Math.atan2(q[1] - p[1], q[0] - p[0]) * 180) / Math.PI;

export default registerMorpCon(defineMorpCon({
  name: 'bounce',
  title: 'Bounce',
  category: 'pointers',
  tier: 'paid',
  tags: ['bounce', 'bounce rate', 'rebound', 'return', 'analytics', 'back'],
  states: ['idle', 'bounced'],
  duration: 560,
  parts: {
    floor: { d: line(4, 20.5, 20, 20.5) },
    path: { d: poly(A, V, V), bounced: { d: poly(A, V, B) } },
    down: { d: head(V, deg(A, V)), bounced: { opacity: 0, d: head(V, deg(A, V), 1) } },
    up: { d: head(V, deg(V, B), 1), opacity: 0, bounced: { opacity: 1, d: head(B, deg(V, B)) } },
  },
  transitions: {
    'idle>bounced': {
      floor: { delay: 0.1, span: 0.4, hop: -0.8 },
      down: { span: 0.25, ease: 'in' },
      path: { delay: 0.15, span: 0.85, ease: 'out' },
      up: { delay: 0.15, span: 0.85, ease: 'out' },
    },
    'bounced>idle': {
      up: { span: 0.7, ease: 'inOut' },
      path: { span: 0.7, ease: 'inOut' },
      down: { delay: 0.6, span: 0.4, ease: 'out' },
    },
  },
}));
