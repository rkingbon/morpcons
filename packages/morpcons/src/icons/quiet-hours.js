/** @mc-source  Quiet Hours: off ↔ scheduled — a crescent moon slides in beside the small clock and its hand sweeps round. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line } from '../shapes.js';

const f = (n) => Math.round(n * 1000) / 1000;
const moon = (cx, cy, R) =>
  `M ${f(cx)} ${f(cy - R)} A ${f(R * 2 / 3)} ${f(R * 2 / 3)} 0 0 0 ${f(cx + R)} ${f(cy)} A ${f(R)} ${f(R)} 0 1 1 ${f(cx)} ${f(cy - R)} Z`;
const M = moon(6.8, 6.8, 4.2);
const C = [14.5, 14.5];
const slide = { origin: [6.8, 6.8], opacity: 0, x: -4, rotate: -30, scheduled: { opacity: 1, x: 0, rotate: 0 } };
const shift = { x: -2, y: -2, scheduled: { x: 0, y: 0 } };

export default registerMorpCon(defineMorpCon({
  name: 'quiet-hours',
  title: 'Quiet Hours',
  category: 'alerts',
  tier: 'paid',
  tags: ['quiet hours', 'bedtime', 'schedule', 'notifications', 'downtime', 'sleep'],
  states: ['off', 'scheduled'],
  duration: 640,
  parts: {
    m: { role: 'mask', d: M, fill: 1, maskWidth: 2.4, ...slide },
    face: { d: circle(C[0], C[1], 7), mask: 'm', ...shift },
    hour: { d: line(14.5, 14.5, 16.8, 15.8), origin: C, mask: 'm', ...shift },
    minute: { d: line(14.5, 14.5, 14.5, 10.5), origin: C, mask: 'm', ...shift, scheduled: { x: 0, y: 0, rotate: 120 } },
    moon: { d: M, ...slide },
  },
  loops: { scheduled: (t) => ({ minute: { rotate: t * 0.06 } }) },
  timing: {
    m: { delay: 0.2, span: 0.8, ease: 'out' },
    moon: { delay: 0.2, span: 0.8, ease: 'out' },
    face: { span: 0.6 },
    hour: { span: 0.6 },
    minute: { span: 0.9, ease: 'inOut' },
  },
}));
