/** @mc-source  SMS Verification: pending ↔ confirmed — the typing dots in the text bubble over the phone stretch and join into a check. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, rect } from '../shapes.js';

const bubble = 'M 21.5 8.5 A 2 2 0 0 1 19.5 10.5 L 12.5 10.5 L 9 13.5 L 9 4.5 A 2 2 0 0 1 11 2.5 L 19.5 2.5 A 2 2 0 0 1 21.5 4.5 Z';
const dot = (x) => line(x, 6.5, x, 6.5);

export default registerMorpCon(defineMorpCon({
  name: 'sms-verify',
  title: 'SMS Verification',
  category: 'identity',
  tier: 'paid',
  tags: ['sms code', 'phone verification', 'text code', 'otp', 'mobile', 'verify'],
  states: ['pending', 'confirmed'],
  duration: 600,
  parts: {
    cut: { role: 'mask', d: bubble, fill: 1, maskWidth: 2.5 },
    phone: { d: rect(3, 7, 10, 14.5, 2.5), mask: 'cut' },
    speaker: { d: line(7, 18, 9, 18) },
    bubble: { d: bubble },
    // three dots → the three strokes of a check
    k0: { d: dot(12.25), confirmed: { d: line(12.5, 6.5, 14.5, 8.5) } },
    k1: { d: dot(15.25), confirmed: { d: line(14.5, 8.5, 16.5, 6.5) } },
    k2: { d: dot(18.25), confirmed: { d: line(16.5, 6.5, 18.5, 4.5) } },
  },
  transitions: {
    'pending>confirmed': {
      k0: { span: 0.6, ease: 'outBack' },
      k1: { delay: 0.1, span: 0.6, ease: 'outBack' },
      k2: { delay: 0.2, span: 0.6, ease: 'outBack' },
    },
    'confirmed>pending': {
      k2: { span: 0.6 },
      k1: { delay: 0.1, span: 0.6 },
      k0: { delay: 0.2, span: 0.6 },
    },
  },
  loops: {
    // typing dots breathe while the code is on its way
    pending: (t) => ({
      k0: { opacity: 0.55 + 0.45 * Math.cos(t / 220) },
      k1: { opacity: 0.55 + 0.45 * Math.cos(t / 220 - 1) },
      k2: { opacity: 0.55 + 0.45 * Math.cos(t / 220 - 2) },
    }),
  },
}));
