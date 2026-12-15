/** @mc-source  Snooze Email: idle ↔ snoozed — a small clock drops onto the envelope's corner and a z floats up beside it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, poly, rect } from '../shapes.js';

const B = [18, 17];
const drop = { opacity: 0, y: -5, snoozed: { opacity: 1, y: 0 } };

export default registerMorpCon(defineMorpCon({
  name: 'mail-snooze',
  title: 'Snooze Email',
  category: 'inbox',
  tier: 'paid',
  tags: ['snooze', 'remind later', 'defer', 'email', 'later', 'clock'],
  states: ['idle', 'snoozed'],
  duration: 600,
  parts: {
    m: { role: 'mask', d: circle(B[0], B[1], 4.2), fill: 1, maskWidth: 2.4, ...drop },
    body: { d: rect(2, 4, 16, 13, 2), mask: 'm' },
    flap: { d: poly([2, 7], [10, 12], [18, 7]), mask: 'm' },
    face: { d: circle(B[0], B[1], 4.2), ...drop },
    hands: { d: poly([18, 15], [18, 17], [19.5, 18]), ...drop },
    z: { d: poly([19.5, 2.5], [22, 2.5], [19.5, 5.5], [22, 5.5]), opacity: 0, y: 3, snoozed: { opacity: 1, y: 0 } },
  },
  loops: { snoozed: (t) => ({ z: { y: Math.sin(t / 400) * 0.8 } }) },
  timing: {
    m: { span: 0.6, ease: 'outBack' },
    face: { span: 0.6, ease: 'outBack' },
    hands: { span: 0.6, ease: 'outBack' },
    z: { delay: 0.45, span: 0.55, ease: 'out' },
  },
}));
