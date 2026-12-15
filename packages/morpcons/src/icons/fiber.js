/** @mc-source  Fiber Optic: idle ↔ active — a light pulse runs up the cable to the connector and its tip glows. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, rect } from '../shapes.js';

// cable: a smooth curve from the bottom-left corner up into the connector
const P = [[4, 21], [4, 15], [13, 19], [13, 13.5]];
const cable = `M ${P[0].join(' ')} C ${P[1].join(' ')} ${P[2].join(' ')} ${P[3].join(' ')}`;
const at = (t) => {
  const u = 1 - t;
  const k = [u * u * u, 3 * u * u * t, 3 * u * t * t, t * t * t];
  return [0, 1].map((j) => P.reduce((s, p, i) => s + p[j] * k[i], 0));
};
const [px, py] = P[0];
const rays = {
  rL: line(9.5, 4.5, 8, 3),
  rM: line(13, 3.5, 13, 2),
  rR: line(16.5, 4.5, 18, 3),
};

export default registerMorpCon(defineMorpCon({
  name: 'fiber',
  title: 'Fiber Optic',
  category: 'networks',
  tier: 'paid',
  tags: ['fiber', 'optic', 'cable', 'broadband', 'light', 'internet'],
  states: ['idle', 'active'],
  duration: 600,
  parts: {
    cable: { d: cable },
    plug: { d: rect(10.5, 9, 5, 4.5, 1) },
    ferrule: { d: line(13, 9, 13, 6.5) },
    pulse: { d: circle(px, py, 1.3), fill: 1, opacity: 0, active: { opacity: 1 } },
    ...Object.fromEntries(Object.entries(rays).map(([k, d]) => [k, { d, origin: [13, 6], opacity: 0, scale: 0.5, active: { opacity: 1, scale: 1 } }])),
  },
  loops: {
    // the pulse travels the cable again and again
    active: (t) => {
      const p = (t / 1300) % 1;
      const [x, y] = at(p);
      return { pulse: { x: x - px, y: y - py, opacity: Math.sin(p * Math.PI) } };
    },
  },
  transitions: {
    'idle>active': {
      pulse: { span: 0.3 },
      rL: { delay: 0.45, span: 0.55, ease: 'out', pop: 0.3 },
      rM: { delay: 0.4, span: 0.55, ease: 'out', pop: 0.3 },
      rR: { delay: 0.5, span: 0.5, ease: 'out', pop: 0.3 },
    },
    'active>idle': { rL: { span: 0.4 }, rM: { span: 0.4 }, rR: { span: 0.4 }, pulse: { span: 0.3 } },
  },
}));
