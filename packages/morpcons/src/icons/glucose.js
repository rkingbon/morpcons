/** @mc-source  Blood Glucose: low → normal → high — the meter's level bar steps up beside a small blood drop. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, rect } from '../shapes.js';

const bar = (top) => line(8, 11.5, 8, top);
const drop = 'M 18 12.5 C 18 12.5 15.5 15.9 15.5 17.5 A 2.5 2.5 0 0 0 20.5 17.5 C 20.5 15.9 18 12.5 18 12.5 Z';

export default registerMorpCon(defineMorpCon({
  name: 'glucose',
  title: 'Blood Glucose',
  category: 'health',
  tier: 'paid',
  tags: ['glucose', 'sugar', 'diabetes', 'meter', 'insulin'],
  states: ['low', 'normal', 'high'],
  duration: 520,
  parts: {
    meter: { d: rect(2.5, 3, 11, 18, 3) },
    screen: { d: rect(5, 5.5, 6, 8, 1.5) },
    bar: { d: bar(11), normal: { d: bar(9.25) }, high: { d: bar(7.5) } },
    button: { d: circle(8, 17.5, 1.2), fill: 1 },
    drop: { d: drop, origin: [18, 20], low: { fill: 0 }, normal: { fill: 0 }, high: { fill: 1 } },
  },
  timing: { bar: { ease: 'outBack' } },
  transitions: {
    'low>normal': { bar: { span: 0.7 }, drop: { delay: 0.3, span: 0.6, hop: 1.2 } },
    'normal>high': { bar: { span: 0.7 }, drop: { delay: 0.3, span: 0.6, hop: 1.2 } },
    'high>low': { drop: { span: 0.4 }, bar: { delay: 0.1, span: 0.9, ease: 'inOut' } },
  },
}));
