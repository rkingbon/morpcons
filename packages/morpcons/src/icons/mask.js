/** @mc-source  Mask: off ↔ on — a circle draws in and clips the picture: the frame fades and the hills pull inside the circle. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, poly, rect } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'mask',
  title: 'Mask',
  category: 'creative',
  tier: 'paid',
  tags: ['mask', 'clip', 'hide', 'crop'],
  states: ['off', 'on'],
  duration: 560,
  parts: {
    frame: { d: rect(3, 3, 18, 18, 2), on: { opacity: 0.25 } },
    clip: { d: circle(12, 12, 8), draw: 0, on: { draw: 1 } },
    hills: {
      d: poly([3, 17], [8.5, 11.5], [13, 16], [16, 13], [21, 17]),
      on: { d: poly([5.4, 15.5], [9.2, 11.8], [13, 15], [15.6, 12.8], [18.6, 15.5]) },
    },
    sun: { d: circle(15.5, 8, 1.5), on: { d: circle(14.5, 8.5, 1.3) } },
  },
  timing: {
    clip: { span: 0.7, ease: 'inOut' },
    frame: { delay: 0.2, span: 0.6 },
    hills: { delay: 0.3, span: 0.7, ease: 'outBack' },
    sun: { delay: 0.3, span: 0.7, ease: 'outBack' },
  },
}));
