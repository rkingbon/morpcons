/** @mc-source  Crowbar: idle ↔ prying — the bar levers on its fulcrum, the claw end lifting while lift marks appear above it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, polygon } from '../shapes.js';

const P = [10, 15];
const bar = 'M 3 17 L 5 15 L 16 15 C 18.5 15 20 13.5 20 11.5 C 20 9.5 18.5 8.5 17 9';
const PRY = 14;
const lift = (x) => ({ d: line(x, 11, x, 11), opacity: 0, prying: { d: line(x, 11.5, x, 9), opacity: 1 } });

export default registerMorpCon(defineMorpCon({
  name: 'crowbar',
  title: 'Crowbar',
  category: 'workshop',
  tier: 'paid',
  tags: ['crowbar', 'pry', 'lever', 'bar'],
  states: ['idle', 'prying'],
  duration: 560,
  parts: {
    fulcrum: { d: polygon([7.5, 20.5], [10, 17], [12.5, 20.5]) },
    bar: { d: bar, origin: P, prying: { rotate: PRY } },
    l1: lift(3.5),
    l2: lift(6),
  },
  transitions: {
    'idle>prying': { bar: { span: 0.65, ease: 'outBack' }, l1: { delay: 0.5, span: 0.45, ease: 'out' }, l2: { delay: 0.55, span: 0.45, ease: 'out' } },
    'prying>idle': { l1: { span: 0.3 }, l2: { span: 0.3 }, bar: { delay: 0.2, span: 0.7, ease: 'outBack' } },
  },
}));
