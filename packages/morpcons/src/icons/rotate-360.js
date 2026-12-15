/** @mc-source  360 View: idle → spinning — the orbit tilts and keeps rocking like a model turning on a turntable. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { poly } from '../shapes.js';

const f = (n) => Math.round(n * 1000) / 1000;
const RX = 9.5, RY = 4.5;
const at = (deg) => [12 + RX * Math.cos((deg * Math.PI) / 180), 12 + RY * Math.sin((deg * Math.PI) / 180)];
// clockwise elliptical arc from a0 to a1 (two segments, like shapes.arc)
const ellArc = (a0, a1) => {
  const [p, m, q] = [at(a0), at((a0 + a1) / 2), at(a1)];
  return `M ${f(p[0])} ${f(p[1])} A ${RX} ${RY} 0 0 1 ${f(m[0])} ${f(m[1])} A ${RX} ${RY} 0 0 1 ${f(q[0])} ${f(q[1])}`;
};
const head = ([x, y], deg, s = 3) => {
  const r = (deg * Math.PI) / 180;
  const bx = x - Math.cos(r) * s, by = y - Math.sin(r) * s;
  const nx = -Math.sin(r) * s, ny = Math.cos(r) * s;
  return poly([bx + nx, by + ny], [x, y], [bx - nx, by - ny]);
};
const START = 92; // the head sits at the front and points right (counterclockwise)
const tangent = (deg) => {
  const r = (deg * Math.PI) / 180;
  return (Math.atan2(RY * Math.cos(r), -RX * Math.sin(r)) * 180) / Math.PI;
};

export default registerMorpCon(defineMorpCon({
  name: 'rotate-360',
  title: '360 View',
  category: 'pointers',
  tier: 'paid',
  tags: ['360', 'rotate', 'view', 'spin', '3d', 'product view'],
  states: ['idle', 'spinning'],
  duration: 560,
  parts: {
    orbit: { d: ellArc(START, 385), spinning: { rotate: -14 } },
    head: { d: head(at(START), tangent(START) + 180), spinning: { rotate: -14 } },
  },
  loops: {
    spinning: (t) => {
      const r = Math.sin((t / 1400) * Math.PI * 2) * 14;
      return { orbit: { rotate: r }, head: { rotate: r } };
    },
  },
  transitions: {
    'idle>spinning': { orbit: { ease: 'outBack' }, head: { ease: 'outBack' } },
  },
}));
