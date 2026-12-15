/** @mc-source  Reschedule: original ↔ moved — the event block slides along the curved arrow to a later day, leaving a ghost of its old slot. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, line, poly, polar, rect } from '../shapes.js';

// U-shaped path under the two days, arrowhead rising into the new day.
const A = [12, 12.8], R = 5.8;
const tip = polar(A[0], A[1], R, 35);
const t = [Math.sin((35 * Math.PI) / 180), -Math.cos((35 * Math.PI) / 180)];
const n = [t[1], -t[0]];
const s = 2.5;
const HEAD = poly(
  [tip[0] - t[0] * s + n[0] * s * 0.85, tip[1] - t[1] * s + n[1] * s * 0.85],
  tip,
  [tip[0] - t[0] * s - n[0] * s * 0.85, tip[1] - t[1] * s - n[1] * s * 0.85],
);

export default registerMorpCon(defineMorpCon({
  name: 'reschedule',
  title: 'Reschedule',
  category: 'time',
  tier: 'paid',
  tags: ['reschedule', 'move event', 'postpone', 'change date', 'delay'],
  states: ['original', 'moved'],
  duration: 640,
  parts: {
    page: { d: rect(3, 4.5, 18, 16.5, 2.5) },
    header: { d: line(3, 9.5, 21, 9.5) },
    ringL: { d: line(8, 2.5, 8, 6.5) },
    ringR: { d: line(16, 2.5, 16, 6.5) },
    path: { d: arc(A[0], A[1], R, 35, 145) },
    head: { d: HEAD },
    ghost: { d: rect(4.8, 11.4, 4.4, 2.5, 1), opacity: 0, moved: { opacity: 0.35 } },
    event: { d: rect(4.8, 11.4, 4.4, 2.5, 1), fill: 1, moved: { d: rect(14.8, 11.4, 4.4, 2.5, 1) } },
  },
  timing: {
    event: { span: 0.8, ease: 'inOut', hop: -4.5 },
    ghost: { delay: 0.5, span: 0.5 },
  },
  transitions: {
    'moved>original': { ghost: { delay: 0, span: 0.4 } },
  },
}));
