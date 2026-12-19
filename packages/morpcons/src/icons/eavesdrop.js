/** @mc-source  Eavesdrop Guard: exposed ↔ blocked — sound waves heading for the ear are cut by a slash, the ear itself stays clear. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, line } from '../shapes.js';

const slash = line(3, 19.5, 10.5, 4.5);
const outer = 'M 11.5 9 A 5 5 0 1 1 21.5 9 C 21.5 13.5 17 14 17 17.5 A 3 3 0 1 1 11 17.5';
const inner = 'M 19 9 A 2.5 2.5 0 0 0 14 9 L 14 10 A 1.6 1.6 0 1 1 14 13.2';

export default registerMorpCon(defineMorpCon({
  name: 'eavesdrop',
  title: 'Eavesdrop Guard',
  category: 'privacy',
  tier: 'paid',
  tags: ['eavesdropping', 'wiretap', 'listening', 'surveillance', 'privacy', 'audio'],
  states: ['exposed', 'blocked'],
  duration: 520,
  parts: {
    gap: { role: 'mask', d: slash, maskWidth: 2.6, draw: 0, blocked: { draw: 1 } },
    outer: { d: outer },
    inner: { d: inner },
    wave1: { d: arc(1, 12, 4.5, -45, 45), mask: 'gap' },
    wave2: { d: arc(1, 12, 8, -42, 42), mask: 'gap' },
    slash: { d: slash, draw: 0, blocked: { draw: 1 } },
  },
  timing: { gap: { ease: 'out' }, slash: { ease: 'out' } },
}));
