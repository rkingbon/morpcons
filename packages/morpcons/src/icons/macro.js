/** @mc-source  Macro: off ↔ on — the small tulip in the frame grows up close until it fills the view. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, line, rect } from '../shapes.js';

const B = [12, 20.5];
const CUP = blob([[8, 6, 0], [10, 8.5, 0], [12, 5.5, 0], [14, 8.5, 0], [16, 6, 0], [16, 10, 1], [12, 14, 1], [8, 10, 1]]);
const grow = { origin: B, scale: 0.55, on: { scale: 1 } };

export default registerMorpCon(defineMorpCon({
  name: 'macro',
  title: 'Macro',
  category: 'camera',
  tier: 'paid',
  tags: ['macro', 'close', 'up', 'detail'],
  states: ['off', 'on'],
  duration: 620,
  parts: {
    frame: { d: rect(3, 3, 18, 18, 3) },
    cup: { d: CUP, ...grow },
    stem: { d: line(12, 14, 12, 20.5), ...grow },
  },
  timing: { cup: { span: 1, ease: 'outBack' }, stem: { span: 1, ease: 'outBack' } },
  transitions: { 'on>off': { cup: { span: 0.8, ease: 'inOut' }, stem: { span: 0.8, ease: 'inOut' } } },
}));
