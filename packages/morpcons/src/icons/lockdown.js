/** @mc-source  Lockdown: normal ↔ lockdown — a grille of bars slides down over the building's door and window. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly, rect } from '../shapes.js';

const XS = [7.5, 10.5, 13.5, 16.5];
const bar = (x) => ({ d: line(x, 8.5, x, 21), draw: 0, lockdown: { draw: 1 } });

export default registerMorpCon(defineMorpCon({
  name: 'lockdown',
  title: 'Lockdown',
  category: 'privacy',
  tier: 'paid',
  tags: ['lockdown', 'shelter in place', 'secure building', 'emergency', 'lock all', 'campus'],
  states: ['normal', 'lockdown'],
  duration: 800,
  parts: {
    house: { d: poly([2, 21], [22, 21]) },
    walls: { d: poly([4, 21], [4, 8.5], [12, 3], [20, 8.5], [20, 21]) },
    door: { d: rect(9.5, 14, 5, 7, 1) },
    win: { d: rect(10.5, 7.5, 3, 3, 0.5) },
    rail: { d: line(5.5, 8.5, 18.5, 8.5), draw: 0, lockdown: { draw: 1 } },
    b0: bar(XS[0]),
    b1: bar(XS[1]),
    b2: bar(XS[2]),
    b3: bar(XS[3]),
  },
  transitions: {
    'normal>lockdown': {
      rail: { span: 0.3 },
      b0: { delay: 0.2, span: 0.6, ease: 'out' },
      b1: { delay: 0.27, span: 0.6, ease: 'out' },
      b2: { delay: 0.34, span: 0.6, ease: 'out' },
      b3: { delay: 0.41, span: 0.59, ease: 'out' },
    },
    'lockdown>normal': {
      b0: { span: 0.5 },
      b1: { span: 0.5 },
      b2: { span: 0.5 },
      b3: { span: 0.5 },
      rail: { delay: 0.5, span: 0.4 },
    },
  },
}));
