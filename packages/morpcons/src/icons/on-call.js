/** @mc-source  On Call: off ↔ on-call — the pager clipped at the person's side lights up its message and buzzes with small marks. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, rect } from '../shapes.js';

const P = rect(14.5, 13.5, 5.5, 7.5, 1.5);
const buzz = { draw: 0, opacity: 0, 'on-call': { draw: 1, opacity: 1 } };
const shake = (t) => {
  const x = Math.sin((t / 70) * Math.PI) * (Math.floor(t / 420) % 2 ? 0 : 0.45);
  return { pager: { x }, screen: { x } };
};

export default registerMorpCon(defineMorpCon({
  name: 'on-call',
  title: 'On Call',
  category: 'people',
  tier: 'paid',
  tags: ['on call', 'pager duty', 'standby', 'rotation', 'incident', 'duty'],
  states: ['off', 'on-call'],
  duration: 560,
  parts: {
    m: { role: 'mask', d: P, fill: 1, maskWidth: 2.4 },
    head: { d: circle(9, 7, 4), mask: 'm' },
    body: { d: 'M 2 21 L 2 19 A 4 4 0 0 1 6 15 L 12 15 A 4 4 0 0 1 16 19 L 16 21', mask: 'm' },
    pager: { d: P },
    screen: { d: line(17.25, 16.5, 17.25, 16.5), 'on-call': { d: line(16.75, 16.5, 17.75, 16.5) } },
    b1: { d: line(15.5, 11, 19, 11), ...buzz },
    b2: { d: line(22, 15, 22, 19), ...buzz },
  },
  timing: {
    screen: { span: 0.5, ease: 'out' },
    b1: { delay: 0.3, span: 0.5, ease: 'out' },
    b2: { delay: 0.4, span: 0.5, ease: 'out' },
  },
  loops: { 'on-call': shake },
}));
