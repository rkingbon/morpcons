/** @mc-source  Humidity: low ↔ high — water fills the drop from the bottom up and the percent sign inside grows into a cut-out. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, rect } from '../shapes.js';

const drop = 'M 12 21.5 C 15.6 21.5 18.5 18.6 18.5 15 C 18.5 13 17.5 11.1 15.5 9.5 C 13.5 7.9 12.3 5.5 12 2.5 C 11.7 5.5 10.5 7.9 8.5 9.5 C 6.5 11.1 5.5 13 5.5 15 C 5.5 18.6 8.4 21.5 12 21.5 Z';
// percent sign centred on (12, 15.5), half-size s
const pct = (s) => [
  line(12 + s, 15.5 - s, 12 - s, 15.5 + s),
  circle(12 - s * 0.85, 15.5 - s * 0.85, 0.6),
  circle(12 + s * 0.85, 15.5 + s * 0.85, 0.6),
].join(' ');
// mask: everything above the water level, plus the percent sign itself (knocked out of the water)
const air = (level, s) => rect(-2, -10, 28, level + 10) + ' ' + pct(s);

export default registerMorpCon(defineMorpCon({
  name: 'humidity',
  title: 'Humidity',
  category: 'sky',
  tier: 'free',
  tags: ['humidity', 'moisture', 'dew', 'percent', 'weather'],
  states: ['low', 'high'],
  duration: 620,
  parts: {
    air: { role: 'mask', d: air(20, 2.4), fill: 1, high: { d: air(8.5, 3) } },
    water: { d: drop, fill: 1, mask: 'air' },
    drop: { d: drop },
    pct: { d: pct(2.4), fill: 1, high: { d: pct(3), opacity: 0 } },
  },
  transitions: {
    'low>high': { air: { span: 0.9, ease: 'out' }, pct: { delay: 0.2, span: 0.6 } },
    'high>low': { air: { span: 0.8 }, pct: { delay: 0.3, span: 0.7 } },
  },
}));
