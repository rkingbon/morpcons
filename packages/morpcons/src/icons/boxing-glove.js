/** @mc-source  Boxing Glove: idle ↔ punching — the glove jabs forward with a squash on impact and speed lines behind. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, line, rect } from '../shapes.js';

const Y = 1.7;
const mitt = [[10.5, 6.5], [13.5, 4.8], [17.5, 5], [20, 8], [19.8, 12.5], [17, 15.5], [12.5, 15.8], [10.5, 14]].map(([x, y]) => [x, y + Y]);
const thumb = [[12, 12], [15, 11], [17.8, 12.6]].map(([x, y]) => [x, y + Y]);
const GLOVE = ['mitt', 'cuff', 'thumb'];

export default registerMorpCon(defineMorpCon({
  name: 'boxing-glove',
  title: 'Boxing Glove',
  category: 'fitness',
  tier: 'paid',
  tags: ['boxing', 'glove', 'punch', 'fight', 'mma'],
  states: ['idle', 'punching'],
  duration: 460,
  parts: {
    mitt: { d: blob(mitt), origin: [20, 12], x: -3, punching: { x: 0 } },
    cuff: { d: rect(7, 7.5 + Y, 3.5, 6.5, 1), origin: [20, 12], x: -3, punching: { x: 0 } },
    thumb: { d: blob(thumb, { closed: false }), origin: [20, 12], x: -3, punching: { x: 0 } },
    speed1: { d: line(2, 8.5 + Y, 4.5, 8.5 + Y), draw: 0, punching: { draw: 1 } },
    speed2: { d: line(2.5, 12.5 + Y, 4.5, 12.5 + Y), draw: 0, punching: { draw: 1 } },
  },
  transitions: {
    'idle>punching': {
      ...Object.fromEntries(GLOVE.map((k) => [k, { span: 0.55, ease: 'in', pop: -0.06 }])),
      speed1: { delay: 0.3, span: 0.5, ease: 'out' },
      speed2: { delay: 0.4, span: 0.5, ease: 'out' },
    },
    'punching>idle': {
      speed1: { span: 0.3 },
      speed2: { span: 0.3 },
      ...Object.fromEntries(GLOVE.map((k) => [k, { delay: 0.1, span: 0.9, ease: 'out' }])),
    },
  },
}));
