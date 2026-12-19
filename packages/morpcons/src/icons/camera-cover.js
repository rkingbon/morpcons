/** @mc-source  Webcam Cover: open ↔ covered — a ridged shutter glides along its track and closes over the camera lens. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, rect } from '../shapes.js';

const shutter = (x) => rect(x, 8.5, 8.5, 7, 1.5);
const ridges = (x) => `${line(x + 3.2, 10.5, x + 3.2, 13.5)} ${line(x + 5.3, 10.5, x + 5.3, 13.5)}`;
const OPEN = 12;
const SHUT = 3.5;

export default registerMorpCon(defineMorpCon({
  name: 'camera-cover',
  title: 'Webcam Cover',
  category: 'privacy',
  tier: 'paid',
  tags: ['webcam cover', 'camera privacy', 'shutter', 'laptop camera', 'cover', 'spy'],
  states: ['open', 'covered'],
  duration: 560,
  parts: {
    m: { role: 'mask', d: shutter(OPEN), fill: 1, maskWidth: 2, covered: { d: shutter(SHUT) } },
    g: { role: 'mask', d: ridges(OPEN), maskWidth: 1.4, covered: { d: ridges(SHUT) } },
    track: { d: rect(1.5, 6.5, 21, 11, 3) },
    lens: { d: circle(7.75, 12, 2.8), mask: 'm' },
    pupil: { d: circle(7.75, 12, 0.5), fill: 1, mask: 'm' },
    shutter: { d: shutter(OPEN), fill: 1, mask: 'g', covered: { d: shutter(SHUT) } },
  },
}));
