/** @mc-source  Key Fob: idle ↔ unlocking — the top button presses in and signal arcs fly out of the fob, pulsing. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, circle, line, rect } from '../shapes.js';

const C = [14.5, 8];

export default registerMorpCon(defineMorpCon({
  name: 'key-fob',
  title: 'Key Fob',
  category: 'vehicles',
  tier: 'paid',
  tags: ['key', 'fob', 'remote', 'car', 'unlock'],
  states: ['idle', 'unlocking'],
  duration: 520,
  parts: {
    ring: { d: circle(9.5, 4.5, 1.5) },
    fob: { d: rect(5, 8, 9, 13.5, 4) },
    btnA: { d: circle(9.5, 12.5, 1.6), origin: [9.5, 12.5], unlocking: { scale: 0.75, fill: 1 } },
    btnB: { d: line(8, 17, 11, 17) },
    arcA: { d: arc(...C, 3, -80, -10), origin: C, opacity: 0, scale: 0.5, unlocking: { opacity: 1, scale: 1 } },
    arcB: { d: arc(...C, 6, -80, -10), origin: C, opacity: 0, scale: 0.6, unlocking: { opacity: 1, scale: 1 } },
  },
  loops: {
    unlocking: (t) => ({
      arcA: { opacity: 0.55 + 0.45 * Math.cos(t / 160) },
      arcB: { opacity: 0.55 + 0.45 * Math.cos(t / 160 - 1.4) },
    }),
  },
  transitions: {
    'idle>unlocking': { btnA: { span: 0.35 }, arcA: { delay: 0.25, span: 0.5, ease: 'out' }, arcB: { delay: 0.4, span: 0.6, ease: 'out' } },
    'unlocking>idle': { arcA: { span: 0.4 }, arcB: { span: 0.4 }, btnA: { delay: 0.2, span: 0.6, ease: 'outBack' } },
  },
}));
