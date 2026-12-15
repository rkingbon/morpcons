/** @mc-source  Warp: flat ↔ warped — the mesh's the mesh rows ripple into an S-wave while the grid nodes stay pinned. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob } from '../shapes.js';

const XS = [4.5, 8.25, 12, 15.75, 19.5];
const YS = [4.5, 12, 19.5];
// one full sine period: the rows bend between the grid nodes, which stay put
const A = 1.5;
const w = (v) => A * Math.sin((2 * Math.PI * (v - 4.5)) / 15);
const open = (pts) => blob(pts, { closed: false });

const parts = {};
YS.forEach((y, i) => {
  parts[`row${i}`] = {
    d: open(XS.map((x) => [x, y])),
    warped: { d: open(XS.map((x) => [x, y + w(x)])) },
  };
});
[4.5, 12, 19.5].forEach((x, i) => {
  parts[`col${i}`] = {
    d: open(XS.map((y) => [x, y])),
    warped: { d: open(XS.map((y) => [x, y])) },
  };
});

export default registerMorpCon(defineMorpCon({
  name: 'warp',
  title: 'Warp',
  category: 'creative',
  tier: 'paid',
  tags: ['warp', 'distort', 'mesh', 'bend'],
  states: ['flat', 'warped'],
  duration: 600,
  parts,
  timing: Object.fromEntries(Object.keys(parts).map((k) => [k, { ease: 'spring' }])),
  transitions: {
    'warped>flat': Object.fromEntries(Object.keys(parts).map((k) => [k, { ease: 'inOut' }])),
  },
}));
