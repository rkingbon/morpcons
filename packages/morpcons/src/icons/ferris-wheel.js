/** @mc-source  Ferris Wheel: idle ↔ turning — the spokes turn round the hub while the gondolas ride the rim and stay level. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, polar } from '../shapes.js';

const C = [12, 10];
const R = 6.5;
const ANG = [-90, 0, 90, 180];
const gondolas = Object.fromEntries(ANG.map((a, i) => {
  const [x, y] = polar(C[0], C[1], R, a);
  return [`g${i}`, { d: circle(x, y, 0.7), fill: 1 }];
}));

export default registerMorpCon(defineMorpCon({
  name: 'ferris-wheel',
  title: 'Ferris Wheel',
  category: 'trips',
  tier: 'paid',
  tags: ['ferris', 'wheel', 'fair', 'amusement', 'ride'],
  states: ['idle', 'turning'],
  duration: 500,
  parts: {
    rim: { d: circle(12, 10, R) },
    spokes: { d: `${line(12, 3.5, 12, 16.5)} ${line(5.5, 10, 18.5, 10)}`, origin: C, turning: { rotate: 45 } },
    legL: { d: line(12, 10, 6.5, 21) },
    legR: { d: line(12, 10, 17.5, 21) },
    ...gondolas,
  },
  loops: {
    turning: (t) => {
      const th = (t * 0.04) % 360;
      const out = { spokes: { rotate: th } };
      ANG.forEach((a, i) => {
        const [x0, y0] = polar(C[0], C[1], R, a);
        const [x1, y1] = polar(C[0], C[1], R, a + th + 45);
        out[`g${i}`] = { x: x1 - x0, y: y1 - y0 };
      });
      return out;
    },
  },
  transitions: {
    'idle>turning': { spokes: { ease: 'in' } },
    'turning>idle': { spokes: { ease: 'out' } },
  },
}));
