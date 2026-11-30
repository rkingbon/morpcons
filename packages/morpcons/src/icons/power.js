/** @mc-source  Power on ↔ off — a slash cuts through and the symbol dims. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, line } from '../shapes.js';

const slash = line(3.5, 3.5, 20.5, 20.5);

export default registerMorpCon(defineMorpCon({
  name: 'power',
  title: 'Power',
  category: 'hardware',
  tier: 'paid',
  tags: ['power', 'on', 'off', 'shutdown', 'turn off', 'switch', 'standby', 'disable'],
  states: ['on', 'off'],
  duration: 460,
  parts: {
    gap: { role: 'mask', d: slash, maskWidth: 2.6, draw: 0, off: { draw: 1 } },
    ring: { d: arc(12, 13, 8.5, -50, 230), mask: 'gap', off: { d: arc(12, 13, 8.5, -60, 240), opacity: 0.55 } },
    stem: { d: line(12, 2.5, 12, 11), mask: 'gap', off: { d: line(12, 4, 12, 9.5), opacity: 0.55 } },
    slash: { d: slash, draw: 0, off: { draw: 1 } },
  },
  timing: { slash: { ease: 'out' }, gap: { ease: 'out' } },
  transitions: {
    'off>on': { ring: { ease: 'outBack', pop: 0.08 }, stem: { ease: 'outBack' }, slash: { span: 0.5 }, gap: { span: 0.5 } },
  },
}));
