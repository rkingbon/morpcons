/** @mc-source  Smart Plug: off ↔ on — the indicator dot lights and two wireless arcs ripple up above the plug. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, circle, line, rect } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'smart-plug',
  title: 'Smart Plug',
  category: 'household',
  tier: 'paid',
  tags: ['smart', 'plug', 'outlet', 'socket', 'automation'],
  states: ['off', 'on'],
  duration: 520,
  parts: {
    body: { d: rect(4.5, 10, 15, 11.5, 3) },
    pinL: { d: line(9.5, 13.5, 9.5, 15.5) },
    pinR: { d: line(14.5, 13.5, 14.5, 15.5) },
    led: { d: circle(12, 18.3, 0.9), origin: [12, 18.3], on: { fill: 1 } },
    w1: { d: arc(12, 12.5, 5, 235, 305), draw: 0, opacity: 0, on: { draw: 1, opacity: 1 } },
    w2: { d: arc(12, 12.5, 8.5, 240, 300), draw: 0, opacity: 0, on: { draw: 1, opacity: 1 } },
  },
  loops: {
    on: (t) => ({ w1: { opacity: 0.75 + 0.25 * Math.sin(t / 300) }, w2: { opacity: 0.75 + 0.25 * Math.sin(t / 300 - 1.2) } }),
  },
  transitions: {
    'off>on': { led: { span: 0.4, pop: 0.4 }, w1: { delay: 0.3, span: 0.5, ease: 'out' }, w2: { delay: 0.45, span: 0.55, ease: 'out' } },
    'on>off': { w2: { span: 0.45 }, w1: { delay: 0.15, span: 0.45 }, led: { delay: 0.4, span: 0.6 } },
  },
}));
