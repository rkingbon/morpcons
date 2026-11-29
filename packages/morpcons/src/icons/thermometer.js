/** @mc-source  Thermometer: low ↔ high — the mercury climbs the tube from the filled bulb. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line } from '../shapes.js';

// tube radius 2.5 (x 9.5–14.5), bulb center (12, 17) r 4.5
const tube = 'M 14.5 13.26 L 14.5 4.5 A 2.5 2.5 0 0 0 9.5 4.5 L 9.5 13.26 A 4.5 4.5 0 1 0 14.5 13.26 Z';
const ticks = (y) => line(17.5, y, 19.5, y);

export default registerMorpCon(defineMorpCon({
  name: 'thermometer',
  title: 'Thermometer',
  category: 'weather',
  tier: 'paid',
  tags: ['thermometer', 'temperature', 'heat', 'cold', 'weather', 'climate', 'low', 'high'],
  states: ['low', 'high'],
  duration: 560,
  parts: {
    tube: { d: tube },
    bulb: { d: circle(12, 17, 1.6), fill: 1, origin: [12, 17] },
    level: { d: line(12, 17, 12, 13), high: { d: line(12, 17, 12, 5.5) } },
    t1: { d: ticks(5), opacity: 0.35, high: { opacity: 1 } },
    t2: { d: ticks(9), opacity: 0.35, high: { opacity: 1 } },
  },
  timing: { level: { ease: 'outBack' } },
  transitions: {
    'low>high': { bulb: { span: 0.4, pop: 0.3 }, level: { delay: 0.1, span: 0.9 }, t2: { delay: 0.45, span: 0.4 }, t1: { delay: 0.6, span: 0.4 } },
    'high>low': { level: { ease: 'inOut' } },
  },
}));
