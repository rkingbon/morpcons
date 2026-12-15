/** @mc-source  Bedtime: awake ↔ asleep — a crescent moon slides over the clock face, the hands drop to bedtime and stars twinkle. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line } from '../shapes.js';

const C = [10.5, 13.5];
// Crescent (Lucide moon at half size) centred near (17, 7).
const MOON = 'M 11.5 2.5 A 3 3 0 0 0 16 7 A 4.5 4.5 0 1 1 11.5 2.5 Z';
const moon = { origin: [11.5, 7], opacity: 0, x: 10, rotate: 40, asleep: { opacity: 1, x: 5, rotate: 0 } };
const star = (o) => ({ origin: o, opacity: 0, scale: 0, asleep: { opacity: 1, scale: 1 } });

export default registerMorpCon(defineMorpCon({
  name: 'bedtime',
  title: 'Bedtime',
  category: 'time',
  tier: 'paid',
  tags: ['bedtime', 'sleep', 'night', 'wind down', 'sleep schedule'],
  states: ['awake', 'asleep'],
  duration: 700,
  parts: {
    m: { role: 'mask', d: MOON, fill: 1, maskWidth: 2.6, ...moon },
    face: { d: circle(10.5, 13.5, 8), mask: 'm' },
    minute: { d: line(10.5, 13.5, 10.5, 8.5), origin: C, mask: 'm', asleep: { rotate: 0 } },
    hour: { d: line(10.5, 13.5, 13.5, 13.5), origin: C, mask: 'm', asleep: { rotate: 210 } },
    moon: { d: MOON, ...moon },
    s1a: { d: line(20, 16, 22, 16), ...star([21, 16]) },
    s1b: { d: line(21, 15, 21, 17), ...star([21, 16]) },
    s2: { d: circle(3.5, 3.5, 0.2), ...star([3.5, 3.5]) },
  },
  loops: {
    asleep: (t) => ({ s1a: { scale: 0.75 + 0.25 * Math.cos(t / 300) }, s1b: { scale: 0.75 + 0.25 * Math.cos(t / 300) }, s2: { opacity: 0.6 + 0.4 * Math.cos(t / 380 + 2) } }),
  },
  timing: {
    m: { span: 0.6, ease: 'out' },
    moon: { span: 0.6, ease: 'out' },
    hour: { delay: 0.2, span: 0.7, ease: 'outBack' },
    s1a: { delay: 0.55, span: 0.45, ease: 'outBack' },
    s1b: { delay: 0.55, span: 0.45, ease: 'outBack' },
    s2: { delay: 0.7, span: 0.3, ease: 'out' },
  },
  transitions: {
    'asleep>awake': { s1a: { delay: 0, span: 0.3 }, s1b: { delay: 0, span: 0.3 }, s2: { delay: 0, span: 0.3 }, m: { delay: 0.2, span: 0.7, ease: 'in' }, moon: { delay: 0.2, span: 0.7, ease: 'in' } },
  },
}));
