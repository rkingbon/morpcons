/** @mc-source  Headlight: low ↔ high — the beam lines swing up from angled-down to straight and reach further out. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line } from '../shapes.js';

const lamp = 'M 10.5 5.5 L 10.5 18.5 C 5.8 18.5 3 15.5 3 12 C 3 8.5 5.8 5.5 10.5 5.5 Z';
const ys = [6.5, 10, 14, 17.5];
const beams = Object.fromEntries(ys.map((y, i) => [`b${i}`, {
  d: line(13.5, y, 18.5, y + 3),
  high: { d: line(13.5, y, 21, y) },
}]));

export default registerMorpCon(defineMorpCon({
  name: 'headlight',
  title: 'Headlight',
  category: 'vehicles',
  tier: 'paid',
  tags: ['headlight', 'beam', 'lights', 'high', 'low'],
  states: ['low', 'high'],
  duration: 500,
  parts: {
    lamp: { d: lamp, high: { fill: 0.25 } },
    ...beams,
  },
  transitions: {
    'low>high': Object.fromEntries(ys.map((_, i) => [`b${i}`, { delay: i * 0.08, span: 0.76, ease: 'outBack' }])),
    'high>low': Object.fromEntries(ys.map((_, i) => [`b${i}`, { delay: i * 0.06, span: 0.82, ease: 'out' }])),
  },
}));
