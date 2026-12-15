/** @mc-source  Selfie check: idle → matching → matched — the head on the phone widens into a pulsing face guide, then the eyes give way to a check. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, circle, poly, rect } from '../shapes.js';

// same structure as circle(): two half arcs, so the head grows into the oval
const oval = 'M 8 10 A 4 5 0 0 1 16 10 A 4 5 0 0 1 8 10';
const down = arc(12, 19, 4.5, 180, 360);

export default registerMorpCon(defineMorpCon({
  name: 'selfie-check',
  title: 'Selfie Check',
  category: 'identity',
  tier: 'paid',
  tags: ['selfie', 'liveness', 'kyc', 'face match', 'identity check', 'verify'],
  states: ['idle', 'matching', 'matched'],
  revert: { matched: 1700 },
  duration: 540,
  parts: {
    phone: { d: rect(5, 2, 14, 20, 3) },
    head: { d: circle(12, 9, 2.5), origin: [12, 10], matching: { d: oval }, matched: { d: oval } },
    shoulders: { d: arc(12, 18, 4.5, 180, 360), matching: { d: down, opacity: 0 }, matched: { d: down, opacity: 0 } },
    eyeL: { d: circle(10, 9, 0.25), fill: 1, origin: [10, 9], opacity: 0, scale: 0.3, matching: { opacity: 1, scale: 1 } },
    eyeR: { d: circle(14, 9, 0.25), fill: 1, origin: [14, 9], opacity: 0, scale: 0.3, matching: { opacity: 1, scale: 1 } },
    check: { d: poly([9.6, 10.2], [11.3, 11.9], [14.4, 8.6]), draw: 0, matched: { draw: 1 } },
  },
  loops: {
    matching: (t) => ({ head: { opacity: 0.6 + 0.4 * Math.cos(t / 170) } }),
  },
  transitions: {
    'idle>matching': { shoulders: { span: 0.45 }, head: { span: 0.7, ease: 'outBack' }, eyeL: { delay: 0.5, span: 0.5, ease: 'outBack' }, eyeR: { delay: 0.55, span: 0.45, ease: 'outBack' } },
    'matching>matched': { eyeL: { span: 0.35 }, eyeR: { span: 0.35 }, check: { delay: 0.3, span: 0.7, ease: 'out' }, head: { delay: 0.5, span: 0.5, pop: 0.1 } },
    'matched>idle': { check: { span: 0.4 }, head: { delay: 0.25, span: 0.75, ease: 'outBack' }, shoulders: { delay: 0.4, span: 0.6 } },
  },
}));
