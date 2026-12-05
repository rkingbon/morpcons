/** @mc-source  Conveyor Belt: stopped ↔ running — the belt starts and boxes glide along it to the right, fading off the end and back on at the start. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, rect } from '../shapes.js';

// Each box rides the same 13px track; the phase keeps the loop at x = 0 when it starts.
const ride = (t, phase) => {
  const p = ((t / 1600) + phase) % 1;
  return { x: 12 * (p - phase), opacity: Math.max(0, Math.min(1, p / 0.1, (1 - p) / 0.15)) };
};
const roll = (t) => ({ scale: 0.6 + 0.4 * Math.abs(Math.cos(t / 120)) });

export default registerMorpCon(defineMorpCon({
  name: 'conveyor',
  title: 'Conveyor Belt',
  category: 'shipping',
  tier: 'paid',
  tags: ['conveyor', 'belt', 'sorting', 'factory', 'automation'],
  states: ['stopped', 'running'],
  duration: 480,
  parts: {
    belt: { d: rect(2.5, 12.5, 19, 6, 3) },
    r1: { d: circle(5.5, 15.5, 1), fill: 1, origin: [5.5, 15.5] },
    r2: { d: circle(12, 15.5, 1), fill: 1, origin: [12, 15.5] },
    r3: { d: circle(18.5, 15.5, 1), fill: 1, origin: [18.5, 15.5] },
    legL: { d: line(6, 18.5, 6, 21.5) },
    legR: { d: line(18, 18.5, 18, 21.5) },
    boxA: { d: rect(3.5, 5.5, 6, 7, 0.8) },
    boxB: { d: rect(13, 6.5, 5.5, 6, 0.8) },
  },
  loops: {
    running: (t) => ({ boxA: ride(t, 0.1), boxB: ride(t, 0.1 + 9.5 / 12), r1: roll(t), r2: roll(t + 40), r3: roll(t + 80) }),
  },
  transitions: {
    'stopped>running': { boxA: { span: 0.6, shake: 0.4 }, boxB: { span: 0.6, shake: 0.4 } },
  },
}));
