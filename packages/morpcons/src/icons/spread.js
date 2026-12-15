/** @mc-source  Spread: together ↔ spread — the center dot pulses and four arrows shoot out to the corners. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, poly } from '../shapes.js';

// top-left arrow pointing away from the center; the others are the same arrow turned 90° at a time
const shaft = (a, b) => line(a, a, b, b);
const head = (b, s = 3) => poly([b, b + s], [b, b], [b + s, b]);

const parts = { dot: { d: circle(12, 12, 1), fill: 1 } };
const transOut = { dot: { span: 0.35, pop: 0.35 } };
const transIn = { dot: { delay: 0.5, span: 0.5 } };
[0, 90, 180, 270].forEach((rot, i) => {
  parts[`shaft${i}`] = { d: shaft(9, 6), rotate: rot, spread: { d: shaft(8.5, 3.5) } };
  parts[`head${i}`] = { d: head(6, 2.4), rotate: rot, spread: { d: head(3.5) } };
  transOut[`shaft${i}`] = { delay: 0.15, span: 0.85, ease: 'outBack' };
  transOut[`head${i}`] = { delay: 0.15, span: 0.85, ease: 'outBack' };
  transIn[`shaft${i}`] = { span: 0.75, ease: 'inOut' };
  transIn[`head${i}`] = { span: 0.75, ease: 'inOut' };
});

export default registerMorpCon(defineMorpCon({
  name: 'spread',
  title: 'Spread',
  category: 'pointers',
  tier: 'paid',
  tags: ['spread', 'distribute', 'radiate', 'broadcast', 'outward', 'expand'],
  states: ['together', 'spread'],
  duration: 520,
  parts,
  transitions: { 'together>spread': transOut, 'spread>together': transIn },
}));
