/** @mc-source  3D Tilt: 2d ↔ 3d — the flat grid tilts back into perspective and blocks extrude. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, polygon } from '../shapes.js';

const f = (n) => Math.round(n * 1000) / 1000;
const D = 2; // depth offset of the top / side faces
// A box standing on the ground: front face and top face. k = 0 lies flat, k = 1 full height.
const block = ([x0, x1, yb, h], k) => {
  const yt = yb - h * k;
  const o = D * k;
  return `M ${f(x0)} ${f(yb)} L ${f(x1)} ${f(yb)} L ${f(x1)} ${f(yt)} L ${f(x0)} ${f(yt)} Z ` +
    `M ${f(x0)} ${f(yt)} L ${f(x0 + o)} ${f(yt - o)} L ${f(x1 + o)} ${f(yt - o)} L ${f(x1)} ${f(yt)}`;
};
// Silhouette of the same box, filled into the mask so grid lines don't show through.
const solid = ([x0, x1, yb, h], k) => {
  const yt = yb - h * k;
  const o = D * k;
  return polygon([x0, yb], [x1, yb], [x1, yt], [x1 + o, yt - o], [x0 + o, yt - o], [x0, yt]);
};
const A = [8.6, 14.6, 16.6, 7];
const blocks = (k) => block(A, k);
const cut = (k) => solid(A, k);

export default registerMorpCon(defineMorpCon({
  name: 'tilt-3d',
  title: '3D Tilt',
  category: 'maps',
  tier: 'paid',
  tags: ['tilt', '3d', 'perspective', 'view', 'buildings'],
  states: ['2d', '3d'],
  duration: 650,
  parts: {
    cut: { role: 'mask', d: cut(0), fill: 1, maskWidth: 1.6, opacity: 0, '3d': { d: cut(1), opacity: 1 } },
    plane: { d: polygon([4, 4], [20, 4], [20, 20], [4, 20]), mask: 'cut', '3d': { d: polygon([6.5, 12.5], [17.5, 12.5], [21, 20], [3, 20]) } },
    v: { d: line(12, 4, 12, 20), mask: 'cut', '3d': { d: line(12, 12.5, 12, 20) } },
    h: { d: line(4, 12, 20, 12), mask: 'cut', '3d': { d: line(4.2, 18.2, 19.8, 18.2) } },
    blocks: { d: blocks(0), opacity: 0, '3d': { d: blocks(1), opacity: 1 } },
  },
  transitions: {
    '2d>3d': {
      plane: { span: 0.55, ease: 'inOut' }, v: { span: 0.55, ease: 'inOut' }, h: { span: 0.55, ease: 'inOut' },
      cut: { delay: 0.45, span: 0.55, ease: 'outBack' },
      blocks: { delay: 0.45, span: 0.55, ease: 'outBack' },
    },
    '3d>2d': {
      blocks: { span: 0.45, ease: 'in' }, cut: { span: 0.45, ease: 'in' },
      plane: { delay: 0.4, span: 0.6 }, v: { delay: 0.4, span: 0.6 }, h: { delay: 0.4, span: 0.6 },
    },
  },
}));
