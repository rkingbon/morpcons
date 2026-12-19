/** @mc-source  Consent: pending ↔ given — the toggle beside the document slides on and a check appears in its track. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, poly, rect } from '../shapes.js';

const PILL = rect(11, 13, 11, 7, 3.5);
const CHECK = poly([13.6, 16.6], [15, 18], [17.2, 15.2]);

export default registerMorpCon(defineMorpCon({
  name: 'consent',
  title: 'Consent',
  category: 'privacy',
  tier: 'paid',
  tags: ['consent', 'opt in', 'agree', 'permission', 'gdpr', 'preferences'],
  states: ['pending', 'given'],
  duration: 650,
  parts: {
    m: { role: 'mask', d: PILL, fill: 1, maskWidth: 2.4 },
    page: { d: 'M 9 21 L 4 21 Q 2 21 2 19 L 2 5 Q 2 3 4 3 L 14 3 Q 16 3 16 5 L 16 10', mask: 'm' },
    l1: { d: line(5.5, 7.5, 12.5, 7.5) },
    l2: { d: line(5.5, 11.5, 10, 11.5) },
    pill: { d: PILL },
    knob: { d: circle(14.5, 16.5, 1.6), given: { d: circle(18.5, 16.5, 1.6) } },
    check: { d: CHECK, draw: 0, opacity: 0, given: { draw: 1, opacity: 1 } },
  },
  transitions: {
    'pending>given': { knob: { span: 0.55, ease: 'outBack' }, check: { delay: 0.45, span: 0.55, ease: 'out', pop: 0.2 } },
    'given>pending': { check: { span: 0.35 }, knob: { delay: 0.2, span: 0.6 } },
  },
}));
