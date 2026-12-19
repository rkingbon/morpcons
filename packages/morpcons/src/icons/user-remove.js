/** @mc-source  Remove User: idle ↔ removed — a minus slides in at the corner and the person fades to a faint outline. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line } from '../shapes.js';

const MINUS = line(15, 17, 21, 17);
const slide = { x: 4, opacity: 0, removed: { x: 0, opacity: 1 } };

export default registerMorpCon(defineMorpCon({
  name: 'user-remove',
  title: 'Remove User',
  category: 'people',
  tier: 'free',
  tags: ['remove user', 'delete member', 'kick', 'unfriend', 'user minus', 'leave'],
  states: ['idle', 'removed'],
  duration: 560,
  parts: {
    m: { role: 'mask', d: MINUS, fill: 1, maskWidth: 2.6, ...slide },
    head: { d: circle(9, 7, 4), mask: 'm', removed: { opacity: 0.4 } },
    body: { d: 'M 2 21 L 2 19 A 4 4 0 0 1 6 15 L 12 15 A 4 4 0 0 1 16 19 L 16 21', mask: 'm', removed: { opacity: 0.4 } },
    minus: { d: MINUS, ...slide },
  },
  timing: {
    m: { span: 0.6, ease: 'out' },
    minus: { span: 0.6, ease: 'out' },
    head: { delay: 0.35, span: 0.65 },
    body: { delay: 0.35, span: 0.65 },
  },
}));
