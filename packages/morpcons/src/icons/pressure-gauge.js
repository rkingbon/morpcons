/** @mc-source  Pressure Gauge: low ↔ high — the needle swings from the low end of the dial into the red zone and quivers there. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, circle, line, polar } from '../shapes.js';

const C = [12, 13];
const [cx, cy] = C;
const tick = (deg) => line(...polar(cx, cy, 4.6, deg), ...polar(cx, cy, 5.6, deg));

export default registerMorpCon(defineMorpCon({
  name: 'pressure-gauge',
  title: 'Pressure Gauge',
  category: 'workshop',
  tier: 'paid',
  tags: ['pressure', 'gauge', 'psi', 'meter'],
  states: ['low', 'high'],
  duration: 560,
  parts: {
    dial: { d: circle(cx, cy, 8) },
    stem: { d: line(12, 3, 12, 5) },
    tickLow: { d: tick(-150) },
    tickMid: { d: tick(-90) },
    // the red zone, a short arc on the high side
    red: { d: arc(cx, cy, 5.1, -55, -20), opacity: 0.5, high: { opacity: 1 } },
    needle: { d: line(cx, cy, cx, cy - 4.2), origin: C, rotate: -55, high: { rotate: 52 } },
    hub: { d: circle(cx, cy, 0.6), fill: 1 },
  },
  loops: {
    high: (t) => ({ needle: { rotate: 3 * Math.sin(t / 45) * (0.6 + 0.4 * Math.sin(t / 400)) } }),
  },
  transitions: {
    'low>high': { needle: { span: 0.8, ease: 'outBack' }, red: { delay: 0.4, span: 0.5 } },
    'high>low': { needle: { span: 0.8, ease: 'out' }, red: { span: 0.4 } },
  },
}));
