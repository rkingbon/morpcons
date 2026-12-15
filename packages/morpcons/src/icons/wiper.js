/** @mc-source  Wiper: idle ↔ wiping — the wiper arm lifts off its rest and sweeps back and forth across the windshield, leaving a wiped arc. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, circle, line, polygon } from '../shapes.js';

const P = [8, 17.5];

export default registerMorpCon(defineMorpCon({
  name: 'wiper',
  title: 'Wiper',
  category: 'vehicles',
  tier: 'paid',
  tags: ['wiper', 'windshield', 'rain', 'wipe', 'car'],
  states: ['idle', 'wiping'],
  duration: 560,
  parts: {
    glass: { d: polygon([2.5, 19.5], [5, 5], [19, 5], [21.5, 19.5]) },
    trace: { d: arc(...P, 7, -165, -15), opacity: 0, draw: 0, wiping: { opacity: 0.4, draw: 1 } },
    arm: { d: line(8, 17.5, 17.5, 17.5), origin: P, rotate: -4, wiping: { rotate: -60 } },
    pivot: { d: circle(8, 17.5, 0.6), fill: 1 },
  },
  loops: {
    wiping: (t) => ({ arm: { rotate: 48 * Math.sin(t / 260) } }),
  },
  transitions: {
    'idle>wiping': { arm: { span: 0.7, ease: 'out' }, trace: { delay: 0.3, span: 0.7, ease: 'out' } },
    'wiping>idle': { trace: { span: 0.4 }, arm: { span: 0.9, ease: 'outBack' } },
  },
}));
