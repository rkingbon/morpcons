/** @mc-source  Bokeh: off ↔ on — sharp background dots swell into soft blurred circles behind the portrait figure. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle } from '../shapes.js';

const HEAD = circle(9, 9.5, 3.2);
const SHOULDERS = 'M 3 21 C 3 16.5 5.5 14.5 9 14.5 C 12.5 14.5 15 16.5 15 21';
const soft = (cx, cy, r0, r1, extra = {}) => ({ d: circle(cx, cy, r0), mask: 'fig', on: { d: circle(cx, cy, r1), opacity: 0.55 }, ...extra });

export default registerMorpCon(defineMorpCon({
  name: 'bokeh',
  title: 'Bokeh',
  category: 'camera',
  tier: 'paid',
  tags: ['bokeh', 'portrait', 'blur', 'background'],
  states: ['off', 'on'],
  duration: 680,
  parts: {
    fig: { role: 'mask', d: `${HEAD} ${SHOULDERS} Z`, fill: 1, maskWidth: 2.4 },
    c1: soft(17.5, 7, 0.4, 3),
    c2: soft(19, 15.5, 0.4, 2.2),
    c3: soft(15, 11.5, 0.4, 1.6),
    head: { d: HEAD },
    body: { d: SHOULDERS },
  },
  timing: {
    c1: { span: 0.7, ease: 'out' },
    c2: { delay: 0.15, span: 0.7, ease: 'out' },
    c3: { delay: 0.3, span: 0.7, ease: 'out' },
  },
}));
