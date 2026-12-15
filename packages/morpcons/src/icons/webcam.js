/** @mc-source  Webcam: off ↔ on — the privacy shutter slides off the lens and the lens lights up. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, rect } from '../shapes.js';

// Everything outside the camera body: the shutter is clipped to the face as it slides away.
const outside = `M -6 -6 L -6 30 L 30 30 L 30 -6 Z ${circle(12, 10, 7.5)}`;

export default registerMorpCon(defineMorpCon({
  name: 'webcam',
  title: 'Webcam',
  category: 'hardware',
  tier: 'free',
  tags: ['webcam', 'camera', 'video', 'privacy', 'shutter', 'meeting'],
  states: ['off', 'on'],
  duration: 560,
  parts: {
    rim: { role: 'mask', d: outside, fill: 1 },
    body: { d: circle(12, 10, 7.5) },
    stand: { d: `${line(12, 17.5, 12, 21)} ${line(8, 21, 16, 21)}` },
    lens: { d: circle(12, 10, 2.5) },
    pupil: { d: circle(12, 10, 0.5), fill: 1, opacity: 0, scale: 0, on: { opacity: 1, scale: 1 } },
    shutter: { d: rect(6.5, 7, 11, 6, 3), fill: 1, mask: 'rim', on: { d: rect(20.5, 7, 8, 6, 3) } },
  },
  transitions: {
    'off>on': { shutter: { span: 0.7, ease: 'in' }, pupil: { delay: 0.55, span: 0.45, ease: 'outBack' } },
    'on>off': { pupil: { span: 0.3 }, shutter: { delay: 0.15, span: 0.85, ease: 'out' } },
  },
}));
