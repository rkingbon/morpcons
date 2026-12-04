/** @mc-source  Voltmeter: low ↔ high — the dial needle swings across the scale from left to right. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, circle, line } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'voltmeter',
  title: 'Voltmeter',
  category: 'lab',
  tier: 'paid',
  tags: ['voltmeter', 'voltage', 'meter', 'electric', 'measure'],
  states: ['low', 'high'],
  duration: 560,
  parts: {
    body: { d: circle(12, 12, 9.5) },
    scale: { d: arc(12, 15.5, 5.5, 195, 345) },
    needle: { d: line(12, 15.5, 12, 12), origin: [12, 15.5], rotate: -50, high: { rotate: 50 } },
    pivot: { d: circle(12, 15.5, 0.3), fill: 1 },
  },
  transitions: {
    'low>high': { needle: { span: 0.9, ease: 'outBack' } },
    'high>low': { needle: { span: 0.9, ease: 'outBack' } },
  },
}));
