/** @mc-source  Safety Goggles: off ↔ on — the goggles drop from the forehead over the eyes and the strap snaps tight. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, circle } from '../shapes.js';

const frame =
  'M 7 8.5 L 17 8.5 A 2.5 2.5 0 0 1 19.5 11 L 19.5 13 A 2.5 2.5 0 0 1 17 15.5 L 15 15.5 C 13.8 15.5 13.2 13.6 12 13.6 C 10.8 13.6 10.2 15.5 9 15.5 L 7 15.5 A 2.5 2.5 0 0 1 4.5 13 L 4.5 11 A 2.5 2.5 0 0 1 7 8.5 Z';
const RAISE = -6;
const UP = { y: RAISE, on: { y: 0 } };
const strap = (side) => {
  const x = (v) => (side < 0 ? v : 24 - v);
  const open = { closed: false };
  return {
    d: blob([[x(4.5), 12], [x(3.2), 13.2], [x(2), 13.6]], open),
    y: RAISE,
    on: { d: blob([[x(4.5), 12], [x(3.25), 12], [x(2), 12]], open), y: 0 },
  };
};

export default registerMorpCon(defineMorpCon({
  name: 'safety-goggles',
  title: 'Safety Goggles',
  category: 'lab',
  tier: 'paid',
  tags: ['goggles', 'safety', 'protection', 'eyes', 'lab'],
  states: ['off', 'on'],
  duration: 560,
  parts: {
    eyeL: { d: circle(8.3, 12.6, 0.8), fill: 1 },
    eyeR: { d: circle(15.7, 12.6, 0.8), fill: 1 },
    frame: { d: frame, ...UP },
    strapL: strap(-1),
    strapR: strap(1),
  },
  transitions: {
    'off>on': {
      frame: { span: 0.6, ease: 'outBack' },
      strapL: { delay: 0.45, span: 0.55, ease: 'outBack' },
      strapR: { delay: 0.45, span: 0.55, ease: 'outBack' },
    },
    'on>off': {
      strapL: { span: 0.4 },
      strapR: { span: 0.4 },
      frame: { delay: 0.15, span: 0.85, ease: 'outBack' },
    },
  },
}));
