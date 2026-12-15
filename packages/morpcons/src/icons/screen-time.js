/** @mc-source  Screen Time: low ↔ high — the hourglass inside the phone drains while the usage bar beside it fills up. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, polygon, rect } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'screen-time',
  title: 'Screen Time',
  category: 'time',
  tier: 'paid',
  tags: ['screen time', 'usage', 'digital wellbeing', 'limit', 'phone'],
  states: ['low', 'high'],
  duration: 700,
  parts: {
    phone: { d: rect(3.5, 2, 12, 20, 2.5) },
    glass: { d: polygon([6.6, 6.5], [12.4, 6.5], [9.5, 12], [12.4, 17.5], [6.6, 17.5], [9.5, 12]) },
    top: { d: polygon([8.3, 8.6], [10.7, 8.6], [9.5, 10.6]), fill: 1, high: { d: polygon([9.5, 11.4], [9.5, 11.4], [9.5, 11.4]), opacity: 0 } },
    bottom: { d: polygon([8.9, 15.8], [10.1, 15.8], [9.5, 15.3]), fill: 1, high: { d: polygon([8.1, 15.8], [10.9, 15.8], [9.5, 13.4]) } },
    track: { d: line(19.5, 4, 19.5, 20), opacity: 0.3 },
    level: { d: line(19.5, 20, 19.5, 16.5), high: { d: line(19.5, 20, 19.5, 6) } },
  },
  timing: {
    top: { span: 0.8, ease: 'inOut' },
    bottom: { delay: 0.1, span: 0.85, ease: 'inOut' },
    level: { delay: 0.2, span: 0.8, ease: 'outBack' },
  },
}));
