/** @mc-source  Sleep: awake ↔ asleep — the open eye sinks into a closed lid curve and z letters drift in. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, poly } from '../shapes.js';

const f = (n) => Math.round(n * 1000) / 1000;
// Almond eye between corners l and r on baseline cy; lids reach top / bot. Same structure for any numbers.
function eye(l, r, cy, top, bot) {
  const w = r - l, cx = (l + r) / 2;
  const ty = (cy - top) * 0.657, by = (bot - cy) * 0.657;
  return `M ${f(l)} ${f(cy)} C ${f(l + w * 0.121)} ${f(cy - ty)} ${f(l + w * 0.295)} ${f(top)} ${f(cx)} ${f(top)} C ${f(r - w * 0.295)} ${f(top)} ${f(r - w * 0.121)} ${f(cy - ty)} ${f(r)} ${f(cy)} C ${f(r - w * 0.121)} ${f(cy + by)} ${f(r - w * 0.295)} ${f(bot)} ${f(cx)} ${f(bot)} C ${f(l + w * 0.295)} ${f(bot)} ${f(l + w * 0.121)} ${f(cy + by)} ${f(l)} ${f(cy)} Z`;
}

export default registerMorpCon(defineMorpCon({
  name: 'sleep',
  title: 'Sleep',
  category: 'health',
  tier: 'paid',
  tags: ['sleep', 'rest', 'bedtime', 'zzz', 'tracking'],
  states: ['awake', 'asleep'],
  duration: 560,
  parts: {
    eye: { d: eye(2.5, 21.5, 12, 5, 19), asleep: { d: eye(3, 15, 14, 16.9, 17.1) } },
    pupil: { d: circle(12, 12, 3), asleep: { d: circle(9, 15, 0), opacity: 0 } },
    z1: { d: poly([16, 3.5], [21, 3.5], [16, 9], [21, 9]), draw: 0, opacity: 0, asleep: { draw: 1, opacity: 1 } },
    z2: { d: poly([10, 4.5], [13.5, 4.5], [10, 8.5], [13.5, 8.5]), draw: 0, opacity: 0, asleep: { draw: 1, opacity: 1 } },
  },
  loops: {
    asleep: (t) => {
      const a = 0.5 + 0.5 * Math.sin(t / 420);
      const b = 0.5 + 0.5 * Math.sin(t / 420 - 1.2);
      return { z1: { y: -0.6 * a, opacity: 0.55 + 0.45 * a }, z2: { y: -0.6 * b, opacity: 0.55 + 0.45 * b } };
    },
  },
  transitions: {
    'awake>asleep': {
      pupil: { span: 0.4, ease: 'in' },
      eye: { delay: 0.1, span: 0.65, ease: 'inOut' },
      z1: { delay: 0.55, span: 0.45, ease: 'out' },
      z2: { delay: 0.7, span: 0.3, ease: 'out' },
    },
    'asleep>awake': {
      z2: { span: 0.3 }, z1: { delay: 0.05, span: 0.3 },
      eye: { delay: 0.25, span: 0.6, ease: 'outBack' },
      pupil: { delay: 0.6, span: 0.4, ease: 'out' },
    },
  },
}));
