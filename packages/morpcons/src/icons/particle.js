/** @mc-source  Particle Collision: idle ↔ colliding — two particles race together and burst into radiating tracks. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, polar } from '../shapes.js';

const spokes = (r0, r1) => Array.from({ length: 8 }, (_, i) => {
  const a = polar(12, 12, r0, i * 45);
  const b = polar(12, 12, r1, i * 45);
  return `M ${a[0]} ${a[1]} L ${b[0]} ${b[1]}`;
}).join(' ');

export default registerMorpCon(defineMorpCon({
  name: 'particle',
  title: 'Particle Collision',
  category: 'lab',
  tier: 'paid',
  tags: ['particle', 'collider', 'physics', 'quantum', 'collision'],
  states: ['idle', 'colliding'],
  duration: 560,
  parts: {
    pL: { d: circle(7, 12, 0.8), fill: 1, colliding: { d: circle(12, 12, 0.8) } },
    pR: { d: circle(17, 12, 0.8), fill: 1, colliding: { d: circle(12, 12, 0.8) } },
    tL: { d: line(2.5, 12, 4.5, 12), colliding: { x: 6, opacity: 0 } },
    tR: { d: line(19.5, 12, 21.5, 12), colliding: { x: -6, opacity: 0 } },
    burst: { d: spokes(4, 9), draw: 0, scale: 0.5, colliding: { draw: 1, scale: 1 } },
  },
  loops: {
    colliding: (t) => ({ burst: { rotate: 8 * Math.sin(t / 400), scale: 1 + 0.05 * Math.sin(t / 200) } }),
  },
  transitions: {
    'idle>colliding': {
      tL: { span: 0.4, ease: 'in' },
      tR: { span: 0.4, ease: 'in' },
      pL: { span: 0.5, ease: 'in' },
      pR: { span: 0.5, ease: 'in' },
      burst: { delay: 0.45, span: 0.55, ease: 'out' },
    },
    'colliding>idle': {
      burst: { span: 0.5, ease: 'in' },
      pL: { delay: 0.3, span: 0.7, ease: 'outBack' },
      pR: { delay: 0.3, span: 0.7, ease: 'outBack' },
      tL: { delay: 0.5, span: 0.5 },
      tR: { delay: 0.5, span: 0.5 },
    },
  },
}));
