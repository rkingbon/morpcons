/** @mc-source  Do Not Disturb: off ↔ on — a crescent moon slides onto the circle's corner and a minus bar settles inside it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line } from '../shapes.js';

const f = (n) => Math.round(n * 1000) / 1000;
const moon = (cx, cy, R) =>
  `M ${f(cx)} ${f(cy - R)} A ${f(R * 2 / 3)} ${f(R * 2 / 3)} 0 0 0 ${f(cx + R)} ${f(cy)} A ${f(R)} ${f(R)} 0 1 1 ${f(cx)} ${f(cy - R)} Z`;
const M = moon(18, 6, 3.6);
const slide = { origin: [18, 6], opacity: 0, x: 4, y: -2, rotate: 40, on: { opacity: 1, x: 0, y: 0, rotate: 0 } };

export default registerMorpCon(defineMorpCon({
  name: 'do-not-disturb',
  title: 'Do Not Disturb',
  category: 'alerts',
  tier: 'free',
  tags: ['do not disturb', 'dnd', 'focus', 'silence', 'quiet', 'mute notifications'],
  states: ['off', 'on'],
  duration: 600,
  parts: {
    m: { role: 'mask', d: M, fill: 1, maskWidth: 2.4, ...slide },
    ring: { d: circle(11, 13, 8.5), mask: 'm' },
    bar: { d: line(7, 13, 15, 13), origin: [11, 13], draw: 0, opacity: 0, y: -3, on: { draw: 1, opacity: 1, y: 0 } },
    moon: { d: M, ...slide },
  },
  timing: {
    m: { span: 0.6, ease: 'out' },
    moon: { span: 0.6, ease: 'out' },
    bar: { delay: 0.3, span: 0.7, ease: 'outBack' },
  },
}));
