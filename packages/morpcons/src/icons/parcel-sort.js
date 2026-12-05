/** @mc-source  Parcel Sorting: idle ↔ sorted — the single track forks into two lanes and the two queued boxes ride off, one up, one down. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly, rect } from '../shapes.js';

const sq = (cx, cy) => rect(cx - 2.25, cy - 2.25, 4.5, 4.5, 0.8);
const cut = { mask: 'holes' };

export default registerMorpCon(defineMorpCon({
  name: 'parcel-sort',
  title: 'Parcel Sorting',
  category: 'shipping',
  tier: 'paid',
  tags: ['sort', 'routing', 'hub', 'distribution', 'split'],
  states: ['idle', 'sorted'],
  duration: 640,
  parts: {
    holes: { role: 'mask', d: sq(5, 12) + ' ' + sq(11, 12), fill: 1, sorted: { d: sq(18.5, 6) + ' ' + sq(18.5, 18) } },
    stem: { d: line(2.5, 12, 11, 12), ...cut },
    up: { d: poly([11, 12], [14, 12], [21, 12]), sorted: { d: poly([11, 12], [14, 6], [21, 6]) }, ...cut },
    down: { d: poly([11, 12], [14, 12], [21, 12]), sorted: { d: poly([11, 12], [14, 18], [21, 18]) }, ...cut },
    boxA: { d: sq(11, 12), sorted: { d: sq(18.5, 6) } },
    boxB: { d: sq(5, 12), sorted: { d: sq(18.5, 18) } },
  },
  transitions: {
    'idle>sorted': {
      up: { span: 0.5 }, down: { span: 0.5 },
      holes: { delay: 0.3, span: 0.7, ease: 'inOut' }, boxA: { delay: 0.3, span: 0.7, ease: 'inOut' }, boxB: { delay: 0.3, span: 0.7, ease: 'inOut' },
    },
    'sorted>idle': {
      holes: { span: 0.7, ease: 'inOut' }, boxA: { span: 0.7, ease: 'inOut' }, boxB: { span: 0.7, ease: 'inOut' },
      up: { delay: 0.5, span: 0.5 }, down: { delay: 0.5, span: 0.5 },
    },
  },
}));
