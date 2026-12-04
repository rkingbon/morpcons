/** @mc-source  Power Pylon: off ↔ on — sparks of current run along the wires hanging from the lattice tower. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line } from '../shapes.js';

const SPARKS = ['spL', 'spR'];

export default registerMorpCon(defineMorpCon({
  name: 'power-pylon',
  title: 'Power Pylon',
  category: 'architecture',
  tier: 'paid',
  tags: ['pylon', 'power', 'line', 'electricity', 'grid', 'utility'],
  states: ['off', 'on'],
  duration: 480,
  parts: {
    legs: { d: 'M 7 21 L 12 3 L 17 21' },
    arm1: { d: line(5, 8, 19, 8) },
    arm2: { d: line(6.5, 13, 17.5, 13) },
    brace: { d: 'M 9.2 13 L 15.5 21 M 14.8 13 L 8.5 21' },
    wireL: { d: 'M 5 8 Q 3.2 8.5 2.5 12' },
    wireR: { d: 'M 19 8 Q 20.8 8.5 21.5 12' },
    spL: { d: circle(5, 8, 1), fill: 1, scale: 0, origin: [5, 8], on: { scale: 1 } },
    spR: { d: circle(19, 8, 1), fill: 1, scale: 0, origin: [19, 8], on: { scale: 1 } },
  },
  loops: {
    on: (t) => {
      const u = (t / 700) % 1;
      const s = Math.sin(u * Math.PI);
      return {
        spL: { x: -2.5 * u, y: 4 * u, scale: 0.4 + 0.6 * s },
        spR: { x: 2.5 * u, y: 4 * u, scale: 0.4 + 0.6 * s },
      };
    },
  },
  transitions: {
    'off>on': Object.fromEntries(SPARKS.map((k) => [k, { span: 0.6, ease: 'outBack' }])),
    'on>off': Object.fromEntries(SPARKS.map((k) => [k, { span: 0.4 }])),
  },
}));
