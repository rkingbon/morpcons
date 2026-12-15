/** @mc-source  Vector: short ↔ long — the arrow from the origin of the axes stretches out and swings to a steeper direction. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, poly } from '../shapes.js';

const O = [5, 19];
const arrow = (len, deg) => {
  const a = (deg * Math.PI) / 180;
  const ux = Math.cos(a);
  const uy = -Math.sin(a);
  const tip = [O[0] + ux * len, O[1] + uy * len];
  const h = 3.4;
  const b = [tip[0] - ux * h, tip[1] - uy * h];
  const n = [-uy * h * 0.75, ux * h * 0.75];
  return {
    shaft: `M ${O[0]} ${O[1]} L ${tip[0]} ${tip[1]}`,
    head: poly([b[0] + n[0], b[1] + n[1]], tip, [b[0] - n[0], b[1] - n[1]]),
  };
};
const S = arrow(11, 24);
const L = arrow(17, 55);

export default registerMorpCon(defineMorpCon({
  name: 'vector',
  title: 'Vector',
  category: 'math',
  tier: 'paid',
  tags: ['vector', 'direction', 'magnitude', 'arrow', 'physics'],
  states: ['short', 'long'],
  duration: 700,
  parts: {
    yaxis: { d: line(5, 3, 5, 21) },
    xaxis: { d: line(3, 19, 21, 19) },
    shaft: { d: S.shaft, long: { d: L.shaft } },
    head: { d: S.head, long: { d: L.head } },
    origin: { d: circle(O[0], O[1], 0.6), fill: 1 },
  },
  timing: {
    shaft: { span: 0.85, ease: 'outBack' },
    head: { span: 0.85, ease: 'outBack' },
  },
}));
