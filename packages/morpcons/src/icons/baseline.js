/** @mc-source  Baseline: idle ↔ aligned — uneven letters drop into place one by one as a baseline draws under them. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, poly } from '../shapes.js';

const drop = (d, y) => ({ d, y, aligned: { y: 0 } });

export default registerMorpCon(defineMorpCon({
  name: 'baseline',
  title: 'Baseline',
  category: 'type',
  tier: 'paid',
  tags: ['baseline', 'alignment', 'typography', 'line', 'grid', 'letters'],
  states: ['idle', 'aligned'],
  duration: 620,
  parts: {
    aLegs: drop(poly([2.5, 18], [5.5, 9], [8.5, 18]), -3),
    aBar: drop(line(3.6, 15, 7.4, 15), -3),
    x1: drop(line(10.8, 12.5, 14.4, 18), -6),
    x2: drop(line(14.4, 12.5, 10.8, 18), -6),
    bStem: drop(line(17, 8.5, 17, 18), -1.5),
    bBowl: drop(circle(19.25, 15.75, 2.25), -1.5),
    base: { d: line(2.5, 21, 21.5, 21), draw: 0, aligned: { draw: 1 } },
  },
  timing: {
    aLegs: { span: 0.7, ease: 'spring' },
    aBar: { span: 0.7, ease: 'spring' },
    x1: { delay: 0.1, span: 0.7, ease: 'spring' },
    x2: { delay: 0.1, span: 0.7, ease: 'spring' },
    bStem: { delay: 0.2, span: 0.7, ease: 'spring' },
    bBowl: { delay: 0.2, span: 0.7, ease: 'spring' },
    base: { span: 0.6, ease: 'out' },
  },
  transitions: {
    'aligned>idle': {
      base: { delay: 0.3, span: 0.7, ease: 'inOut' },
    },
  },
}));
