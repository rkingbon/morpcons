/** @mc-source  Bottom Navigation: first ↔ second — on a phone's bottom tab bar the active dot hops to the next slot and grows. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, rect } from '../shapes.js';

const Y = 18.6;
const dot = (x) => ({ d: circle(x, Y, 0.35), fill: 1 });

export default registerMorpCon(defineMorpCon({
  name: 'bottom-nav',
  title: 'Bottom Navigation',
  category: 'layout',
  tier: 'free',
  tags: ['bottom navigation', 'tab bar', 'mobile nav', 'app bar', 'navigation', 'tabs'],
  states: ['first', 'second'],
  duration: 560,
  parts: {
    phone: { d: rect(5.5, 2.5, 13, 19, 2.5) },
    bar: { d: line(5.5, 15.5, 18.5, 15.5) },
    d0: dot(8.8),
    d1: dot(12),
    d2: dot(15.2),
    active: { d: circle(8.8, Y, 1.3), fill: 1, second: { d: circle(12, Y, 1.3) } },
  },
  timing: { active: { span: 0.8, ease: 'outBack', hop: 2, pop: 0.25 } },
}));
