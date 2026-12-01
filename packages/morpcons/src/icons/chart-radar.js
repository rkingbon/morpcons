/** @mc-source  Radar Chart: small ↔ large — the data polygon pushes out toward the outer web on every axis. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { polar, polygon } from '../shapes.js';

const CX = 12;
const CY = 12.6;
const angles = [-90, -18, 54, 126, 198];
const shape = (radii) => polygon(...angles.map((a, i) => polar(CX, CY, radii[i], a)));

const web = shape([9.5, 9.5, 9.5, 9.5, 9.5]);
const small = [3.5, 2.5, 3.5, 2, 3];
const large = [6.5, 5, 6, 4.5, 6];

export default registerMorpCon(defineMorpCon({
  name: 'chart-radar',
  title: 'Radar Chart',
  category: 'data-visuals',
  tier: 'paid',
  tags: ['radar', 'spider', 'skills', 'comparison', 'polygon'],
  states: ['small', 'large'],
  duration: 580,
  parts: {
    web: { d: web },
    data: { d: shape(small), large: { d: shape(large) } },
  },
  transitions: {
    'small>large': { data: { ease: 'outBack' } },
    'large>small': { data: { ease: 'inOut' } },
  },
}));
