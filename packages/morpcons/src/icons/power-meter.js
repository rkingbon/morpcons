/** @mc-source  Power Meter: idle ↔ spinning — the counter digits roll in the window and the dial needle sweeps right. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, line, rect } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'power-meter',
  title: 'Power Meter',
  category: 'ecology',
  tier: 'paid',
  tags: ['meter', 'electricity', 'usage', 'kwh', 'consumption'],
  states: ['idle', 'spinning'],
  duration: 600,
  parts: {
    box: { d: rect(3, 3, 18, 18, 3) },
    win: { d: rect(7, 15, 10, 3.5, 1) },
    digits: { d: 'M 10 16.75 L 10 16.75 M 12 16.75 L 12 16.75 M 14 16.75 L 14 16.75', spinning: { y: 0 } },
    dial: { d: arc(12, 11.5, 5.5, 200, 340) },
    needle: { d: line(12, 11.5, 12, 7), origin: [12, 11.5], rotate: -55, spinning: { rotate: 55 } },
  },
  timing: { needle: { span: 0.9, ease: 'outBack' } },
  loops: {
    spinning: (t) => ({
      digits: { opacity: 0.4 + 0.6 * Math.abs(Math.cos((t / 400) * Math.PI)) },
      needle: { rotate: 4 * Math.sin((t / 500) * Math.PI) },
    }),
  },
}));
