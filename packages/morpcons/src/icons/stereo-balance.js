/** @mc-source  Stereo Balance: left ↔ center ↔ right — the pan dot slides along the bar between the L and R markers, lighting the side it favours. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, poly } from '../shapes.js';

const Y = 16;
const dot = (x) => circle(x, Y, 2.6);

export default registerMorpCon(defineMorpCon({
  name: 'stereo-balance',
  title: 'Stereo Balance',
  category: 'audio-video',
  tier: 'paid',
  tags: ['balance', 'stereo', 'pan', 'left', 'right'],
  states: ['left', 'center', 'right'],
  duration: 560,
  parts: {
    L: { d: poly([3.5, 4], [3.5, 10], [7, 10]), opacity: 1, center: { opacity: 1 }, right: { opacity: 0.35 } },
    R: { d: 'M 17.5 10 L 17.5 4 L 19 4 Q 20.8 4 20.8 5.6 Q 20.8 7.2 19 7.2 L 17.5 7.2 M 19 7.2 L 20.8 10', opacity: 0.35, center: { opacity: 1 }, right: { opacity: 1 } },
    bar: { d: line(3, Y, 21, Y) },
    tick: { d: line(12, Y - 2.5, 12, Y + 2.5) },
    dot: { d: dot(5.5), fill: 1, center: { d: dot(12) }, right: { d: dot(18.5) } },
  },
  timing: { dot: { ease: 'outBack' } },
}));
