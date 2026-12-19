/** @mc-source  Tamper Seal: intact ↔ broken — the scalloped seal across the box's seam tears down a zigzag and its right half peels away. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly, polar, rect } from '../shapes.js';

const C = [12, 12.5];
const R = 5;
const N = 5; // scallops per half
const half = (a0) => {
  const pts = Array.from({ length: N + 1 }, (_, i) => polar(C[0], C[1], R, a0 + (i * 180) / N));
  const sr = R * Math.sin(Math.PI / (2 * N)) * 1.25;
  const f = (n) => Math.round(n * 1000) / 1000;
  return `M ${f(pts[0][0])} ${f(pts[0][1])}` + pts.slice(1).map(([x, y]) => ` A ${f(sr)} ${f(sr)} 0 0 1 ${f(x)} ${f(y)}`).join('');
};
const zig = poly([12, 7.5], [10.7, 9.6], [13.3, 11.6], [10.7, 13.5], [13.3, 15.5], [12, 17.5]);
const peel = { origin: [12, 17.5], broken: { x: 1.2, rotate: 20 } };

export default registerMorpCon(defineMorpCon({
  name: 'tamper-seal',
  title: 'Tamper Seal',
  category: 'privacy',
  tier: 'paid',
  tags: ['tamper seal', 'tamper evident', 'seal', 'integrity', 'package', 'security'],
  states: ['intact', 'broken'],
  duration: 600,
  parts: {
    box: { d: rect(2, 4, 20, 17, 2) },
    seam: { d: `${line(12, 4, 12, 6)} ${line(12, 19, 12, 21)}` },
    left: { d: half(90) },
    zigL: { d: zig, draw: 0, broken: { draw: 1 } },
    right: { d: half(270), ...peel },
    zigR: { d: zig, draw: 0, broken: { draw: 1 }, ...peel },
  },
  transitions: {
    'intact>broken': { zigL: { span: 0.45, ease: 'in' }, zigR: { span: 0.45, ease: 'in' }, right: { delay: 0.35, span: 0.65, ease: 'outBack' } },
  },
}));
