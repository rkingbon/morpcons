/** @mc-source  Watermark: off ↔ on — a translucent copyright mark fades in diagonally across the photo, which dims behind it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, circle, poly, rect } from '../shapes.js';

const C = [12, 12];
const mark = { origin: C, opacity: 0, x: -4, y: 4, on: { opacity: 1, x: 0, y: 0 } };

export default registerMorpCon(defineMorpCon({
  name: 'watermark',
  title: 'Watermark',
  category: 'camera',
  tier: 'paid',
  tags: ['watermark', 'copyright', 'brand', 'protect'],
  states: ['off', 'on'],
  duration: 640,
  parts: {
    frame: { d: rect(3, 3, 18, 18, 2) },
    ridge: { d: poly([3.5, 19], [10, 12], [14, 16], [16.5, 13.5], [20.5, 17.5]), on: { opacity: 0.3 } },
    ring: { d: circle(12, 12, 4.5), ...mark },
    c: { d: arc(12, 12, 2, 40, 320), ...mark },
  },
  timing: { ridge: { span: 0.6 }, ring: { span: 0.8, ease: 'out' }, c: { delay: 0.1, span: 0.8, ease: 'out' } },
}));
