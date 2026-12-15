/** @mc-source  Box Cutter: retracted ↔ extended — the thumb slider pushes forward and the angled blade slides out of the handle. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, polygon, rect } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'box-cutter',
  title: 'Box Cutter',
  category: 'workshop',
  tier: 'paid',
  tags: ['box', 'cutter', 'knife', 'utility', 'blade'],
  states: ['retracted', 'extended'],
  duration: 480,
  parts: {
    body: { d: rect(3, 9.5, 13, 6, 2) },
    groove: { d: line(6.5, 12.5, 12.5, 12.5) },
    knob: { d: circle(6.5, 12.5, 1.1), fill: 1, extended: { x: 5 } },
    blade: {
      d: polygon([16, 11], [16.3, 11], [16.6, 14], [16, 14]),
      opacity: 0,
      extended: { d: polygon([16, 11], [18.5, 11], [21, 14], [16, 14]), opacity: 1 },
    },
  },
  transitions: {
    'retracted>extended': { knob: { span: 0.6, ease: 'out' }, blade: { span: 0.6, ease: 'out' } },
    'extended>retracted': { knob: { span: 0.6 }, blade: { span: 0.6 } },
  },
}));
