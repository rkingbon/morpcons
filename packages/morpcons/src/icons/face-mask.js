/** @mc-source  Face Mask: off ↔ on — the mask slides up over the mouth and the ear loops draw out to the sides. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, circle, poly } from '../shapes.js';

const up = { opacity: 1, y: 0 };
const down = { opacity: 0, y: 7 };

export default registerMorpCon(defineMorpCon({
  name: 'face-mask',
  title: 'Face Mask',
  category: 'health',
  tier: 'paid',
  tags: ['mask', 'face', 'protection', 'surgical', 'covid'],
  states: ['off', 'on'],
  duration: 560,
  parts: {
    head: { d: circle(12, 12, 9) },
    eyeL: { d: circle(9, 7.5, 1), fill: 1 },
    eyeR: { d: circle(15, 7.5, 1), fill: 1 },
    mouth: { d: arc(12, 12, 3.5, 30, 150), on: { opacity: 0, draw: 0 } },
    mask: { d: 'M 5.5 12 L 12 10.5 L 18.5 12 L 17.8 15.8 C 16 18.6 8 18.6 6.2 15.8 Z', ...down, on: up },
    loopL: { d: poly([5.6, 12.6], [3.2, 10.8]), draw: 0, on: { draw: 1 } },
    loopR: { d: poly([18.4, 12.6], [20.8, 10.8]), draw: 0, on: { draw: 1 } },
  },
  transitions: {
    'off>on': {
      mouth: { span: 0.3 },
      mask: { delay: 0.1, span: 0.6, ease: 'outBack' },
      loopL: { delay: 0.6, span: 0.4, ease: 'out' },
      loopR: { delay: 0.6, span: 0.4, ease: 'out' },
    },
    'on>off': {
      loopL: { span: 0.3 },
      loopR: { span: 0.3 },
      mask: { delay: 0.2, span: 0.6, ease: 'in' },
      mouth: { delay: 0.6, span: 0.4 },
    },
  },
}));
