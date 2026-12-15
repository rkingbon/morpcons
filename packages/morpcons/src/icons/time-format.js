/** @mc-source  12 / 24 Hour: twelve-hour ↔ twenty-four-hour — the dial's hour ring turns a notch and a second ring of hour dots appears inside it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, polar } from '../shapes.js';

const C = [12, 12];
const parts = {
  face: { d: circle(12, 12, 9.5) },
};
const timing = {};
for (let i = 0; i < 12; i++) {
  const [x, y] = polar(12, 12, 7, -90 + i * 30);
  parts[`o${i}`] = { d: circle(x, y, 0.1), origin: C, 'twenty-four-hour': { rotate: 30 } };
  timing[`o${i}`] = { span: 0.7, ease: 'outBack' };
  const [u, v] = polar(12, 12, 4.4, -75 + i * 30);
  parts[`i${i}`] = { d: circle(u, v, 0), origin: C, opacity: 0, scale: 0.3, rotate: -40, 'twenty-four-hour': { opacity: 1, scale: 1, rotate: 0 } };
  timing[`i${i}`] = { delay: 0.25 + i * 0.02, span: 0.5, ease: 'out' };
}
parts.minute = { d: line(12, 12, 12, 7.2), origin: C, 'twenty-four-hour': { d: line(12, 12, 12, 10.2) } };
parts.hour = { d: line(12, 12, 15, 13.6), origin: C, 'twenty-four-hour': { d: line(12, 12, 13.4, 12.8) } };

export default registerMorpCon(defineMorpCon({
  name: 'time-format',
  title: '12 / 24 Hour',
  category: 'time',
  tier: 'paid',
  tags: ['24 hour', '12 hour', 'time format', 'am pm', 'clock setting'],
  states: ['twelve-hour', 'twenty-four-hour'],
  duration: 680,
  parts,
  timing: { ...timing, minute: { span: 0.5 }, hour: { span: 0.5 } },
}));
