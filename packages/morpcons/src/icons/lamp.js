/** @mc-source  Lamp: off ↔ on — the pull cord tugs down and light rays fan out beneath the shade. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, polygon } from '../shapes.js';

const ray = (x1, y1, x2, y2) => ({ d: line(x1, y1, x2, y2), draw: 0, opacity: 0, on: { draw: 1, opacity: 1 } });

export default registerMorpCon(defineMorpCon({
  name: 'lamp',
  title: 'Lamp',
  category: 'household',
  tier: 'free',
  tags: ['lamp', 'light', 'desk', 'reading', 'floor-lamp'],
  states: ['off', 'on'],
  duration: 520,
  parts: {
    shade: { d: polygon([8.5, 3], [15.5, 3], [19, 11], [5, 11]) },
    stem: { d: line(12, 11, 12, 20) },
    base: { d: line(8, 20.5, 16, 20.5) },
    cord: { d: line(14.5, 11, 14.5, 13.5) },
    knob: { d: circle(14.5, 14.6, 0.7), fill: 1 },
    r0: ray(6, 13.8, 4.5, 15.8),
    r1: ray(18, 13.8, 19.5, 15.8),
  },
  transitions: {
    'off>on': {
      cord: { span: 0.5, hop: -1.2 },
      knob: { span: 0.5, hop: -1.2 },
      r0: { delay: 0.35, span: 0.65, ease: 'out' },
      r1: { delay: 0.35, span: 0.65, ease: 'out' },
    },
    'on>off': {
      cord: { span: 0.5, hop: -1.2 },
      knob: { span: 0.5, hop: -1.2 },
      r0: { delay: 0.2, span: 0.5 },
      r1: { delay: 0.2, span: 0.5 },
    },
  },
}));
