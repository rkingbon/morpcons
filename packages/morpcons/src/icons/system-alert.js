/** @mc-source  System Alert: idle ↔ critical — an exclamation mark pops onto the monitor's screen and the whole frame shakes. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, rect } from '../shapes.js';

const O = [12, 21];
const pop = { origin: [12, 10], opacity: 0, scale: 0.3, critical: { opacity: 1, scale: 1 } };

export default registerMorpCon(defineMorpCon({
  name: 'system-alert',
  title: 'System Alert',
  category: 'alerts',
  tier: 'paid',
  tags: ['system alert', 'critical', 'os warning', 'error', 'computer', 'security'],
  states: ['idle', 'critical'],
  duration: 600,
  parts: {
    screen: { d: rect(2, 3, 20, 14, 2), origin: O },
    stand: { d: line(12, 17, 12, 21), origin: O },
    foot: { d: line(8, 21, 16, 21), origin: O },
    bar: { d: line(12, 6.8, 12, 10.6), ...pop },
    dot: { d: circle(12, 13.6, 0.2), ...pop },
  },
  loops: {
    critical: (t) => {
      const burst = Math.pow(Math.max(0, Math.sin(t / 380)), 6);
      const sh = { x: 0.7 * Math.sin(t / 22) * burst };
      return { screen: sh, stand: sh, foot: sh, bar: sh, dot: sh };
    },
  },
  timing: {
    bar: { span: 0.55, ease: 'outBack' },
    dot: { delay: 0.2, span: 0.55, ease: 'outBack' },
  },
  transitions: {
    'idle>critical': { screen: { wiggle: 5 }, stand: { wiggle: 5 }, foot: { wiggle: 5 }, bar: { span: 0.55, ease: 'outBack', wiggle: 5 }, dot: { delay: 0.2, span: 0.55, ease: 'outBack' } },
  },
}));
