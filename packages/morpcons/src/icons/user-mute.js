/** @mc-source  Mute Participant: idle ↔ muted — a slash draws through the mic beside the person. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, rect, circle } from '../shapes.js';

const CAP = rect(16.75, 11.5, 3, 5, 1.5);
const CRADLE = 'M 15.5 15.5 A 2.75 2.75 0 0 0 21 15.5';
const STEM = line(18.25, 18.25, 18.25, 20.5);
const SLASH = line(14.5, 11, 22, 20.5);

export default registerMorpCon(defineMorpCon({
  name: 'user-mute',
  title: 'Mute Participant',
  category: 'people',
  tier: 'paid',
  tags: ['mute participant', 'mute user', 'silence', 'moderator', 'call', 'meeting'],
  states: ['idle', 'muted'],
  duration: 560,
  parts: {
    m: { role: 'mask', d: `${CAP} ${CRADLE} ${STEM}`, fill: 1, maskWidth: 2.6 },
    head: { d: circle(9, 7, 4), mask: 'm' },
    body: { d: 'M 2 21 L 2 19 A 4 4 0 0 1 6 15 L 12 15 A 4 4 0 0 1 16 19 L 16 21', mask: 'm' },
    cap: { d: CAP },
    cradle: { d: CRADLE },
    stem: { d: STEM },
    slash: { d: SLASH, draw: 0, muted: { draw: 1 } },
  },
  timing: { slash: { span: 0.75, ease: 'out' } },
}));
