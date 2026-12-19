/** @mc-source  Add Photo: idle ↔ added — the photo's corner is cut away as a plus pops onto it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, poly, rect } from '../shapes.js';

const B = [18.5, 18.5];
const pop = { origin: B, opacity: 0, scale: 0.3, added: { opacity: 1, scale: 1 } };

export default registerMorpCon(defineMorpCon({
  name: 'photo-add',
  title: 'Add Photo',
  category: 'camera',
  tier: 'free',
  tags: ['add', 'photo', 'upload', 'image', 'new'],
  states: ['idle', 'added'],
  duration: 520,
  parts: {
    m: { role: 'mask', d: circle(B[0], B[1], 4.2), fill: 1, maskWidth: 1, ...pop },
    frame: { d: rect(3, 3, 18, 18, 2), mask: 'm' },
    ridge: { d: poly([3, 18], [9, 12], [14.5, 17.5]), mask: 'm' },
    sun: { d: circle(15, 8.5, 1.6), mask: 'm' },
    v: { d: line(B[0], 15.5, B[0], 21.5), ...pop },
    h: { d: line(15.5, B[1], 21.5, B[1]), ...pop },
  },
  timing: {
    m: { span: 0.6, ease: 'outBack' },
    v: { delay: 0.15, span: 0.6, ease: 'outBack' },
    h: { delay: 0.25, span: 0.6, ease: 'outBack' },
  },
}));
