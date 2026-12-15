/** @mc-source  Converge: apart ↔ together — four corner arrows slide in toward the center dot, which pops as they arrive. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, poly } from '../shapes.js';

// top-left arrow pointing at the center; the others are the same arrow turned 90° at a time
const shaft = (a, b) => line(a, a, b, b);
const head = (b, s = 3) => poly([b, b - s], [b, b], [b - s, b]);

const parts = { dot: { d: circle(12, 12, 1), fill: 1 } };
const transIn = { dot: { delay: 0.55, span: 0.45, pop: 0.35 } };
const transOut = { dot: { span: 0.4 } };
[0, 90, 180, 270].forEach((rot, i) => {
  parts[`shaft${i}`] = { d: shaft(3.5, 8), rotate: rot, together: { d: shaft(6, 8.8) } };
  parts[`head${i}`] = { d: head(8), rotate: rot, together: { d: head(8.8, 2.3) } };
  transIn[`shaft${i}`] = { span: 0.75, ease: 'inOut' };
  transIn[`head${i}`] = { span: 0.75, ease: 'inOut' };
  transOut[`shaft${i}`] = { delay: 0.1, span: 0.9, ease: 'outBack' };
  transOut[`head${i}`] = { delay: 0.1, span: 0.9, ease: 'outBack' };
});

export default registerMorpCon(defineMorpCon({
  name: 'converge',
  title: 'Converge',
  category: 'pointers',
  tier: 'paid',
  tags: ['converge', 'focus', 'center', 'gather', 'collapse', 'inward'],
  states: ['apart', 'together'],
  duration: 520,
  parts,
  transitions: { 'apart>together': transIn, 'together>apart': transOut },
}));
