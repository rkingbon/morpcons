/** @mc-source  No Plastic: allowed ↔ banned — a slashed circle draws over the plastic bottle. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, line, rect } from '../shapes.js';

const SLASH = line(5.6, 5.6, 18.4, 18.4);
const BOTTLE = 'M 10.6 6 L 10.6 7.2 C 9 8 9 8.8 9 10 L 9 18.2 A 1.4 1.4 0 0 0 10.4 19.6 L 13.6 19.6 A 1.4 1.4 0 0 0 15 18.2 L 15 10 C 15 8.8 15 8 13.4 7.2 L 13.4 6';

export default registerMorpCon(defineMorpCon({
  name: 'plastic-ban',
  title: 'No Plastic',
  category: 'ecology',
  tier: 'paid',
  tags: ['plastic', 'free', 'ban', 'no', 'single-use'],
  states: ['allowed', 'banned'],
  duration: 640,
  parts: {
    m: { role: 'mask', d: SLASH, fill: 0, maskWidth: 2.4, draw: 0, banned: { draw: 1 } },
    cap: { d: rect(10.2, 4, 3.6, 2, 0.6), mask: 'm' },
    bottle: { d: BOTTLE, mask: 'm' },
    ridge: { d: line(9, 12.5, 15, 12.5), mask: 'm' },
    ridge2: { d: line(9, 15.5, 15, 15.5), mask: 'm' },
    ring: { d: arc(12, 12, 9.5, -135, 225), draw: 0, banned: { draw: 1 } },
    slash: { d: SLASH, draw: 0, banned: { draw: 1 } },
  },
  timing: { ring: { span: 0.6, ease: 'out' }, slash: { delay: 0.45, span: 0.55, ease: 'out' }, m: { delay: 0.45, span: 0.55, ease: 'out' } },
  transitions: {
    'banned>allowed': { slash: { span: 0.4 }, m: { span: 0.4 }, ring: { delay: 0.3, span: 0.6 } },
  },
}));
