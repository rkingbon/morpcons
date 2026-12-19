/** @mc-source  Photo Tag: idle ↔ tagged — a name tag pops onto the corner of the portrait photo, pointing at the person. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, polygon, rect } from '../shapes.js';

const TAG = polygon([13, 18.5], [15.5, 15.5], [22, 15.5], [22, 21.5], [15.5, 21.5]);
const O = [17.5, 18.5];
const pop = { origin: O, opacity: 0, scale: 0.3, tagged: { opacity: 1, scale: 1 } };
const spring = { span: 0.65, ease: 'outBack' };

export default registerMorpCon(defineMorpCon({
  name: 'photo-tag',
  title: 'Photo Tag',
  category: 'camera',
  tier: 'paid',
  tags: ['tag', 'people', 'photo', 'face'],
  states: ['idle', 'tagged'],
  duration: 560,
  parts: {
    m: { role: 'mask', d: TAG, fill: 1, maskWidth: 2.4, ...pop },
    frame: { d: rect(2, 2, 16, 16, 2), mask: 'm' },
    head: { d: circle(10, 8.3, 2.8), mask: 'm' },
    body: { d: 'M 4.5 18 A 5.5 5.5 0 0 1 15.5 18', mask: 'm' },
    tag: { d: TAG, ...pop },
    hole: { d: circle(17.3, 18.5, 0.5), fill: 1, ...pop },
  },
  timing: { m: spring, tag: spring, hole: { delay: 0.15, span: 0.65, ease: 'outBack' } },
}));
