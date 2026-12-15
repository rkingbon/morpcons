/** @mc-source  Cube: front ↔ rotated — the wireframe cube turns around its vertical axis, swinging its side face round to the front. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, polygon } from '../shapes.js';

const EL = (25 * Math.PI) / 180;
const S = 5.6;
function project(deg) {
  const t = (deg * Math.PI) / 180;
  const P = ([x, y, z]) => {
    const xr = x * Math.cos(t) + z * Math.sin(t);
    const zr = -x * Math.sin(t) + z * Math.cos(t);
    return [12 + xr * S, 12.6 + (-y * Math.cos(EL) + zr * Math.sin(EL)) * S];
  };
  const hull = [[1, 1, -1], [-1, 1, -1], [-1, -1, -1], [-1, -1, 1], [1, -1, 1], [1, 1, 1]].map(P);
  const near = P([-1, 1, 1]);
  return {
    hull: polygon(...hull),
    a: line(...near, ...P([1, 1, 1])),
    b: line(...near, ...P([-1, 1, -1])),
    c: line(...near, ...P([-1, -1, 1])),
  };
}
const F = project(18);
const R = project(72);

export default registerMorpCon(defineMorpCon({
  name: 'cube',
  title: 'Cube',
  category: 'geometry',
  tier: 'free',
  tags: ['cube', '3d', 'box', 'block', 'solid'],
  states: ['front', 'rotated'],
  duration: 680,
  parts: {
    hull: { d: F.hull, rotated: { d: R.hull } },
    a: { d: F.a, rotated: { d: R.a } },
    b: { d: F.b, rotated: { d: R.b } },
    c: { d: F.c, rotated: { d: R.c } },
  },
  timing: {
    hull: { span: 1, ease: 'inOut' },
    a: { span: 1, ease: 'inOut' },
    b: { span: 1, ease: 'inOut' },
    c: { span: 1, ease: 'inOut' },
  },
}));
