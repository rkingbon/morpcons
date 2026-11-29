/** @mc-source  One-time code: empty → entering → done — blank slots shrink into dots one by one, then hop. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, rect } from '../shapes.js';

const xs = [7, 12, 17];
const dash = (x) => line(x - 0.9, 12, x + 0.9, 12);
const dot = (x) => line(x - 0.01, 12, x + 0.01, 12);
const filled = { entering: [true, false, false], done: [true, true, true] };

const slots = {};
xs.forEach((x, i) => {
  const part = { d: dash(x), origin: [x, 12] };
  for (const s of ['entering', 'done']) part[s] = filled[s][i] ? { d: dot(x), scale: 1.35 } : { d: dash(x) };
  slots[`s${i}`] = part;
});

export default registerMorpCon(defineMorpCon({
  name: 'otp',
  title: 'One-Time Code',
  category: 'security',
  tier: 'paid',
  tags: ['otp', 'one-time code', 'pin', 'passcode', '2fa', 'verification code', 'mfa', 'password'],
  states: ['empty', 'entering', 'done'],
  revert: { done: 1600 },
  duration: 520,
  parts: {
    field: { d: rect(2, 6, 20, 12, 2.5) },
    ...slots,
  },
  timing: { s0: { ease: 'outBack' }, s1: { ease: 'outBack' }, s2: { ease: 'outBack' } },
  loops: {
    // the next empty slot blinks like a cursor
    entering: (t) => ({ s1: { opacity: 0.6 + 0.4 * Math.cos(t / 170) } }),
  },
  transitions: {
    'empty>entering': { s0: { span: 0.6, ease: 'outBack' } },
    'entering>done': {
      s1: { span: 0.45, ease: 'outBack', hop: 1.5 },
      s2: { delay: 0.2, span: 0.45, ease: 'outBack', hop: 1.5 },
      s0: { delay: 0.45, span: 0.55, hop: 2 },
      field: { delay: 0.55, span: 0.45, pop: 0.05 },
    },
    'done>empty': {
      s2: { span: 0.5 },
      s1: { delay: 0.15, span: 0.5 },
      s0: { delay: 0.3, span: 0.5 },
    },
  },
}));
