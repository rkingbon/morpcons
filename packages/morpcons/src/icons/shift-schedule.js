/** @mc-source  Shift Schedule: day ↔ night — the sun on the roster sinks below its horizon and a crescent moon rises into the slot. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, circle, line, rect } from '../shapes.js';

const f = (n) => Math.round(n * 1000) / 1000;
// Crescent opening to the right, centred on (cx, cy).
const moon = (cx, cy, r) => {
  const a = cx + r * 0.5, b = r * 0.866;
  return `M ${f(a)} ${f(cy - b)} A ${f(r)} ${f(r)} 0 1 0 ${f(a)} ${f(cy + b)} A ${f(r * 0.85)} ${f(r * 0.85)} 0 0 1 ${f(a)} ${f(cy - b)} Z`;
};
const ray = (deg, dy = 0) => {
  const a = (deg * Math.PI) / 180;
  return line(12 + 5.2 * Math.cos(a), 13 + dy + 5.2 * Math.sin(a), 12 + 6.6 * Math.cos(a), 13 + dy + 6.6 * Math.sin(a));
};
const sky = { mask: 'm' };

export default registerMorpCon(defineMorpCon({
  name: 'shift-schedule',
  title: 'Shift Schedule',
  category: 'time',
  tier: 'paid',
  tags: ['shift', 'roster', 'rota', 'schedule', 'work hours'],
  states: ['day', 'night'],
  duration: 760,
  parts: {
    m: { role: 'mask', d: rect(2, 14.2, 20, 9), fill: 1, maskWidth: 2.4 },
    frame: { d: rect(3, 3, 18, 18, 2.5) },
    horizon: { d: line(3, 13, 21, 13) },
    row1: { d: line(6.5, 17, 10.5, 17) },
    row2: { d: line(13.5, 17, 17.5, 17) },
    sun: { d: arc(12, 13, 3.4, 180, 360), ...sky, night: { d: arc(12, 20, 3.4, 180, 360) } },
    r1: { d: ray(225), ...sky, night: { d: ray(225, 7), opacity: 0 } },
    r2: { d: ray(270), ...sky, night: { d: ray(270, 7), opacity: 0 } },
    r3: { d: ray(315), ...sky, night: { d: ray(315, 7), opacity: 0 } },
    moon: { d: moon(12.6, 19, 3.1), ...sky, opacity: 0, night: { d: moon(12.6, 8.4, 3.1), opacity: 1 } },
    star: { d: circle(17.5, 6.5, 0), origin: [17.5, 6.5], opacity: 0, scale: 0, night: { opacity: 1, scale: 1 } },
  },
  timing: {
    sun: { span: 0.5, ease: 'in' },
    r1: { span: 0.4, ease: 'in' },
    r2: { span: 0.4, ease: 'in' },
    r3: { span: 0.4, ease: 'in' },
    moon: { delay: 0.4, span: 0.6, ease: 'out' },
    star: { delay: 0.75, span: 0.25, ease: 'outBack' },
  },
  transitions: {
    'night>day': { moon: { delay: 0, span: 0.5, ease: 'in' }, star: { delay: 0, span: 0.2 }, sun: { delay: 0.4, span: 0.6, ease: 'out' }, r1: { delay: 0.6, span: 0.4, ease: 'out' }, r2: { delay: 0.6, span: 0.4, ease: 'out' }, r3: { delay: 0.6, span: 0.4, ease: 'out' } },
  },
}));
