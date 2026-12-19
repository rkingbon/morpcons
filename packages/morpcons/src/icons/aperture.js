/** @mc-source  Aperture: open ↔ closed — the iris blades turn inward and the hexagonal opening shrinks. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, polar } from '../shapes.js';

const R = 8.6;
// Blade i: an edge of the inner hexagon, extended until it meets the barrel.
const blade = (rIn, rot, i) => {
  const [ax, ay] = polar(12, 12, rIn, rot + i * 60);
  const [bx, by] = polar(12, 12, rIn, rot + (i + 1) * 60);
  const len = Math.hypot(bx - ax, by - ay);
  const ux = (bx - ax) / len, uy = (by - ay) / len;
  const vx = ax - 12, vy = ay - 12;
  const dot = vx * ux + vy * uy;
  const t = -dot + Math.sqrt(dot * dot - (vx * vx + vy * vy) + R * R);
  return line(ax, ay, ax + ux * t, ay + uy * t);
};

const blades = {};
for (let i = 0; i < 6; i++) {
  blades[`b${i}`] = { d: blade(5, -90, i), closed: { d: blade(2.1, -72, i) } };
}

export default registerMorpCon(defineMorpCon({
  name: 'aperture',
  title: 'Aperture',
  category: 'camera',
  tier: 'free',
  tags: ['aperture', 'lens', 'iris', 'f-stop', 'photo'],
  states: ['open', 'closed'],
  duration: 560,
  parts: {
    barrel: { d: circle(12, 12, 9.5) },
    ...blades,
  },
  timing: Object.fromEntries(Object.keys(blades).map((k) => [k, { ease: 'inOut' }])),
}));
