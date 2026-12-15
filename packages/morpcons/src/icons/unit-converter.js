/** @mc-source  Unit Converter: a ↔ b — the two unit boxes swing around each other and swap places along the curved arrows. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, arcHead, circle, line, rect } from '../shapes.js';

const C = [12, 12];
const swap = { origin: C, b: { rotate: 180 } };

export default registerMorpCon(defineMorpCon({
  name: 'unit-converter',
  title: 'Unit Converter',
  category: 'math',
  tier: 'paid',
  tags: ['convert', 'units', 'conversion', 'measure', 'swap'],
  states: ['a', 'b'],
  duration: 760,
  parts: {
    boxA: { d: rect(2.5, 3, 10, 7, 2), ...swap },
    dotA: { d: circle(7.5, 6.5, 0.8), fill: 1, ...swap },
    boxB: { d: rect(11.5, 14, 10, 7, 2), ...swap },
    linesB: { d: line(14.5, 17.5, 18.5, 17.5), ...swap },
    arcR: { d: arc(14.5, 12, 5, -90, -5) },
    headR: { d: arcHead(14.5, 12, 5, -5, 2.4) },
    arcL: { d: arc(9.5, 12, 5, 90, 175) },
    headL: { d: arcHead(9.5, 12, 5, 175, 2.4) },
  },
  timing: {
    boxA: { span: 0.85, ease: 'inOut' },
    dotA: { span: 0.85, ease: 'inOut' },
    boxB: { span: 0.85, ease: 'inOut' },
    linesB: { span: 0.85, ease: 'inOut' },
    arcR: { span: 1, ease: 'out', pop: 0.08 },
    headR: { span: 1, ease: 'out', pop: 0.08 },
    arcL: { span: 1, ease: 'out', pop: 0.08 },
    headL: { span: 1, ease: 'out', pop: 0.08 },
  },
}));
