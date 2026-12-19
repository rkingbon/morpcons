/** @mc-source  RSVP: pending → going → declined — the invite card flips and its question mark turns into a check, then an x. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, poly, rect } from '../shapes.js';

const C = [12, 13];
const show = (s) => ({ opacity: 0, scale: 0.4, origin: C, [s]: { opacity: 1, scale: 1 } });
const flip = { span: 0.7, wiggle: 10 };

export default registerMorpCon(defineMorpCon({
  name: 'rsvp',
  title: 'RSVP',
  category: 'community',
  tier: 'paid',
  tags: ['rsvp', 'event', 'attend', 'going', 'invite', 'response'],
  states: ['pending', 'going', 'declined'],
  duration: 700,
  parts: {
    card: { d: rect(3, 4.5, 18, 17, 2.5), origin: C },
    strip: { d: line(3, 8.5, 21, 8.5), origin: C },
    hook: { d: 'M 10 12.6 A 2.3 2.3 0 1 1 13.2 14.6 Q 12 15.2 12 16.2', ...show('pending') },
    dot: { d: circle(12, 18.6, 0.15), ...show('pending') },
    check: { d: poly([8.5, 14.8], [11, 17.3], [15.5, 12.3]), ...show('going') },
    x: { d: 'M 9.5 12.3 L 14.5 17.3 M 14.5 12.3 L 9.5 17.3', ...show('declined') },
  },
  timing: {
    card: flip, strip: flip,
    hook: { span: 0.5, ease: 'outBack' }, dot: { span: 0.5, ease: 'outBack' },
    check: { delay: 0.3, span: 0.6, ease: 'outBack' }, x: { delay: 0.3, span: 0.6, ease: 'outBack' },
  },
}));
