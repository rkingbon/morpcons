/** @mc-source  Ordinal: plain ↔ ordinal — the 1 steps left and a small raised "st" slides in at its upper right. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, line, poly } from '../shapes.js';

const open = { closed: false };
const s = blob([[14, 5.6], [12.1, 4.6], [10.2, 5.8], [11.4, 7.7], [13.6, 8.8], [13.9, 10.8], [11.9, 11.9], [9.9, 11]], open);
const tStem = blob([[17.5, 3.5, 0], [17.5, 9.6], [18.6, 11.6], [20.4, 11.4]], open);
const tBar = line(15.8, 6, 19.8, 6);
const IN = { x: 4, opacity: 0, ordinal: { x: 0, opacity: 1 } };

export default registerMorpCon(defineMorpCon({
  name: 'ordinal',
  title: 'Ordinal',
  category: 'type',
  tier: 'paid',
  tags: ['ordinal', '1st', 'rank', 'position', 'place', 'number'],
  states: ['plain', 'ordinal'],
  duration: 560,
  parts: {
    one: { d: poly([8.5, 7.5], [12, 4.5], [12, 20]), ordinal: { d: poly([3, 7.5], [6, 4.5], [6, 20]) } },
    foot: { d: line(8.5, 20, 15.5, 20), ordinal: { d: line(3, 20, 9, 20) } },
    s: { d: s, ...IN },
    tStem: { d: tStem, ...IN },
    tBar: { d: tBar, ...IN },
  },
  timing: {
    one: { span: 0.6 },
    foot: { span: 0.6 },
    s: { delay: 0.3, span: 0.7, ease: 'out' },
    tStem: { delay: 0.4, span: 0.6, ease: 'out' },
    tBar: { delay: 0.4, span: 0.6, ease: 'out' },
  },
  transitions: {
    'ordinal>plain': {
      s: { span: 0.5, ease: 'in' },
      tStem: { span: 0.5, ease: 'in' },
      tBar: { span: 0.5, ease: 'in' },
      one: { delay: 0.3, span: 0.7 },
      foot: { delay: 0.3, span: 0.7 },
    },
  },
}));
