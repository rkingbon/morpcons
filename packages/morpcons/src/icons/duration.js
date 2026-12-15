/** @mc-source  Duration: short ↔ long — the solid slice on the clock face fans out from a quarter to two thirds of the dial. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, circle } from '../shapes.js';

const C = [12, 12];
// 60° solid wedge starting at 12 o'clock; four of them fan out by rotation.
const WEDGE = 'M 12 12 L' + arc(12, 12, 5, -90, -30).slice(1) + ' Z';
const w = (short, long) => ({ d: WEDGE, origin: C, fill: 1, rotate: short, long: { rotate: long } });

export default registerMorpCon(defineMorpCon({
  name: 'duration',
  title: 'Duration',
  category: 'time',
  tier: 'paid',
  tags: ['duration', 'length', 'time spent', 'elapsed', 'span'],
  states: ['short', 'long'],
  duration: 680,
  parts: {
    face: { d: circle(12, 12, 9) },
    w1: w(0, 0),
    w2: w(0, 60),
    w3: w(30, 120),
    w4: w(30, 180),
  },
  timing: {
    w2: { span: 0.7, ease: 'out' },
    w3: { delay: 0.1, span: 0.75, ease: 'out' },
    w4: { delay: 0.2, span: 0.8, ease: 'outBack' },
  },
  transitions: {
    'long>short': { w2: { delay: 0.2, span: 0.8, ease: 'inOut' }, w3: { delay: 0.1, span: 0.8, ease: 'inOut' }, w4: { delay: 0, span: 0.8, ease: 'inOut' } },
  },
}));
