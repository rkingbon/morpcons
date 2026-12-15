/** @mc-source  Bulk Email: idle ↔ sending — a stack of three envelopes fans out and the back ones fly off up-right one after another. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { poly, rect } from '../shapes.js';

const f = (n) => Math.round(n * 1000) / 1000;
// Masks live in a part's own coordinate space, so masked parts move by morphing `d`
// (translate dx/dy, scale s and rotate r° about o) instead of by transforms.
const tf = (d, dx, dy, s = 1, r = 0, o = [12, 12]) => {
  const c = Math.cos((r * Math.PI) / 180);
  const n = Math.sin((r * Math.PI) / 180);
  return d.replace(/(-?[\d.]+) (-?[\d.]+)/g, (_, a, b) => {
    const x = (a - o[0]) * s;
    const y = (b - o[1]) * s;
    return `${f(o[0] + x * c - y * n + dx)} ${f(o[1] + x * n + y * c + dy)}`;
  });
};

const BODY = rect(2, 13, 11, 8, 1.5);
const FLAP = poly([2, 14.5], [7.5, 18], [13, 14.5]);
const C = [7.5, 17];
// idle: a tight stack; sending: spread along a diagonal flight path, shrinking as they go.
const at = (d, k, sending) => (sending ? [tf(d, 0, 0), tf(d, 7, -7.5, 0.75, 0, C), tf(d, 11.5, -12.5, 0.55, 0, C)] : [tf(d, 0, 0), tf(d, 3, -3), tf(d, 6, -6)])[k];
const env = (d, k) => ({ d: at(d, k, false), sending: { d: at(d, k, true) } });

export default registerMorpCon(defineMorpCon({
  name: 'mail-bulk',
  title: 'Bulk Email',
  category: 'inbox',
  tier: 'paid',
  tags: ['bulk email', 'mass email', 'blast', 'campaign', 'marketing', 'send all'],
  states: ['idle', 'sending'],
  duration: 760,
  parts: {
    m1: { role: 'mask', fill: 1, maskWidth: 2.4, ...env(BODY, 0) },
    m2: { role: 'mask', fill: 1, maskWidth: 2.4, ...env(BODY, 1) },
    b3: { mask: 'm2', ...env(BODY, 2), sending: { d: at(BODY, 2, true), opacity: 0.55 } },
    f3: { mask: 'm2', ...env(FLAP, 2), sending: { d: at(FLAP, 2, true), opacity: 0.55 } },
    b2: { mask: 'm1', ...env(BODY, 1) },
    f2: { mask: 'm1', ...env(FLAP, 1) },
    b1: { d: BODY },
    f1: { d: FLAP },
  },
  transitions: {
    'idle>sending': {
      b3: { span: 0.6, ease: 'outBack' },
      f3: { span: 0.6, ease: 'outBack' },
      m2: { delay: 0.2, span: 0.6, ease: 'outBack' },
      b2: { delay: 0.2, span: 0.6, ease: 'outBack' },
      f2: { delay: 0.2, span: 0.6, ease: 'outBack' },
      b1: { delay: 0.45, span: 0.4, hop: 1 },
      f1: { delay: 0.45, span: 0.4, hop: 1 },
      m1: { delay: 0.45, span: 0.4, hop: 1 },
    },
    'sending>idle': {
      m2: { span: 0.6 },
      b2: { span: 0.6 },
      f2: { span: 0.6 },
      b3: { delay: 0.25, span: 0.75 },
      f3: { delay: 0.25, span: 0.75 },
    },
  },
}));
