/** @mc-source  Visible ↔ Hidden — a slash draws through and cuts a gap. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line } from '../shapes.js';

const outline = 'M 2.5 12 C 4.8 7.4 8.1 5 12 5 C 15.9 5 19.2 7.4 21.5 12 C 19.2 16.6 15.9 19 12 19 C 8.1 19 4.8 16.6 2.5 12 Z';
const slash = line(3.5, 3.5, 20.5, 20.5);

export default registerMorpCon(defineMorpCon({
  name: 'eye',
  title: 'Show / Hide',
  category: 'toggles',
  tier: 'free',
  tags: ['eye', 'visible', 'hidden', 'password', 'show', 'hide', 'visibility'],
  states: ['visible', 'hidden'],
  duration: 420,
  parts: {
    gap: { role: 'mask', d: slash, maskWidth: 2.6, draw: 0, hidden: { draw: 1 } },
    outline: { d: outline, mask: 'gap', hidden: { d: 'M 2.5 12 C 4.8 7.9 8.1 5.8 12 5.8 C 15.9 5.8 19.2 7.9 21.5 12 C 19.2 16.1 15.9 18.2 12 18.2 C 8.1 18.2 4.8 16.1 2.5 12 Z' } },
    pupil: { d: circle(12, 12, 3), mask: 'gap', hidden: { d: circle(12, 12, 2.6) } },
    slash: { d: slash, draw: 0, hidden: { draw: 1 } },
  },
  timing: { slash: { ease: 'out' }, gap: { ease: 'out' } },
}));
