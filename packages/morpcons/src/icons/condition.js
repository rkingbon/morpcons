/** @mc-source  Condition: idle → yes / no — the arrow under the decision diamond swings to the left exit (yes) or right exit (no), which fills. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, poly, polygon } from '../shapes.js';

const P = [12, 14.5];
const EL = [5.5, 19.5];
const ER = [18.5, 19.5];
const ang = (Math.atan2(EL[1] - P[1], EL[0] - P[0]) * 180) / Math.PI - 90; // rotation of the pointing-down arrow to the left exit
const arrow = { origin: P, yes: { rotate: ang }, no: { rotate: -ang } };

export default registerMorpCon(defineMorpCon({
  name: 'condition',
  title: 'Condition',
  category: 'ai',
  tier: 'paid',
  tags: ['condition', 'if', 'branch', 'decision', 'logic', 'rule'],
  states: ['idle', 'yes', 'no'],
  duration: 520,
  parts: {
    node: { d: polygon([12, 2.5], [18, 8.5], [12, 14.5], [6, 8.5]) },
    shaft: { d: line(P[0], P[1], P[0], P[1] + 4), ...arrow },
    head: { d: poly([10.3, 16.8], [12, 18.5], [13.7, 16.8]), ...arrow },
    exitL: { d: circle(EL[0], EL[1], 1.6), origin: EL, yes: { fill: 1 } },
    exitR: { d: circle(ER[0], ER[1], 1.6), origin: ER, no: { fill: 1 } },
  },
  timing: {
    shaft: { span: 0.7, ease: 'outBack' },
    head: { span: 0.7, ease: 'outBack' },
    exitL: { delay: 0.5, span: 0.5 },
    exitR: { delay: 0.5, span: 0.5 },
  },
  transitions: {
    'idle>yes': { exitL: { delay: 0.5, span: 0.5, pop: 0.3 } },
    'idle>no': { exitR: { delay: 0.5, span: 0.5, pop: 0.3 } },
    'yes>no': { exitL: { delay: 0, span: 0.4 }, exitR: { delay: 0.55, span: 0.45, pop: 0.3 } },
    'no>yes': { exitR: { delay: 0, span: 0.4 }, exitL: { delay: 0.55, span: 0.45, pop: 0.3 } },
    'yes>idle': { exitL: { delay: 0, span: 0.4 } },
    'no>idle': { exitR: { delay: 0, span: 0.4 } },
  },
}));
