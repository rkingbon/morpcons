/** @mc-source  Block User: idle ↔ blocked — a slashed circle swings in over the person's shoulder. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line } from '../shapes.js';

const B = [17.5, 17];
const swing = { origin: [9, 21], opacity: 0, rotate: 70, scale: 0.6, blocked: { opacity: 1, rotate: 0, scale: 1 } };

export default registerMorpCon(defineMorpCon({
  name: 'user-block',
  title: 'Block User',
  category: 'people',
  tier: 'paid',
  tags: ['block', 'ban', 'blocked user', 'restrict', 'mute user', 'report'],
  states: ['idle', 'blocked'],
  duration: 600,
  parts: {
    m: { role: 'mask', d: circle(B[0], B[1], 4.2), fill: 1, maskWidth: 2.4, ...swing },
    head: { d: circle(9, 7, 4), mask: 'm' },
    body: { d: 'M 2 21 L 2 19 A 4 4 0 0 1 6 15 L 12 15 A 4 4 0 0 1 16 19 L 16 21', mask: 'm' },
    ring: { d: circle(B[0], B[1], 4.2), ...swing },
    slash: { d: line(14.5, 20, 20.5, 14), ...swing },
  },
  timing: {
    m: { span: 0.8, ease: 'outBack' },
    ring: { span: 0.8, ease: 'outBack' },
    slash: { span: 0.8, ease: 'outBack' },
  },
}));
