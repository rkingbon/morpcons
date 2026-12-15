/** @mc-source  Cube Net: folded ↔ unfolded — the cube's faces hinge open and lie flat as a cross-shaped net. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { polygon } from '../shapes.js';

// folded: cube seen from above-right
const EL = (24 * Math.PI) / 180;
const YAW = (-34 * Math.PI) / 180;
const SC = 5.2;
const P = ([x, y, z]) => {
  const xr = x * Math.cos(YAW) + z * Math.sin(YAW);
  const zr = -x * Math.sin(YAW) + z * Math.cos(YAW);
  return [12 + xr * SC, 12.4 + (-y * Math.cos(EL) + zr * Math.sin(EL)) * SC];
};
// unfolded: a row of four squares with flaps above and below the second
const S = 5;
const sq = (col, row) => {
  const x = 2 + col * S;
  const y = 9.5 + row * S;
  return [[x, y], [x + S, y], [x + S, y + S], [x, y + S]]; // TL TR BR BL
};
// each face: net square + matching cube corners (TL TR BR BL), visible when folded?
const FACES = {
  left: [sq(0, 0), [[-1, 1, -1], [-1, 1, 1], [-1, -1, 1], [-1, -1, -1]], false],
  front: [sq(1, 0), [[-1, 1, 1], [1, 1, 1], [1, -1, 1], [-1, -1, 1]], true],
  right: [sq(2, 0), [[1, 1, 1], [1, 1, -1], [1, -1, -1], [1, -1, 1]], true],
  back: [sq(3, 0), [[1, 1, -1], [-1, 1, -1], [-1, -1, -1], [1, -1, -1]], false],
  top: [sq(1, -1), [[-1, 1, -1], [1, 1, -1], [1, 1, 1], [-1, 1, 1]], true],
  bottom: [sq(1, 1), [[-1, -1, 1], [1, -1, 1], [1, -1, -1], [-1, -1, -1]], false],
};

const parts = {};
const timing = {};
for (const [k, [flat, cube, seen]] of Object.entries(FACES)) {
  parts[k] = {
    d: polygon(...cube.map(P)),
    opacity: seen ? 1 : 0,
    unfolded: { d: polygon(...flat), opacity: 1 },
  };
  timing[k] = { delay: k === 'back' ? 0.15 : 0, span: 0.85, ease: 'inOut' };
}

export default registerMorpCon(defineMorpCon({
  name: 'cube-net',
  title: 'Cube Net',
  category: 'geometry',
  tier: 'paid',
  tags: ['net', 'unfold', 'cube', 'template', 'packaging'],
  states: ['folded', 'unfolded'],
  duration: 820,
  parts,
  timing,
}));
