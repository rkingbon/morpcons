/** @mc-source  Call Waiting: idle ↔ waiting — the handset nudges and three hold dots pop in beside it and blink in turn. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle } from '../shapes.js';

const handset =
  'M 22 16.92 L 22 19.92 A 2 2 0 0 1 19.82 21.92 A 19.79 19.79 0 0 1 11.19 18.85 A 19.5 19.5 0 0 1 5.19 12.85 A 19.79 19.79 0 0 1 2.12 4.18 A 2 2 0 0 1 4.11 2 L 7.11 2 A 2 2 0 0 1 9.11 3.72 A 12.84 12.84 0 0 0 9.81 6.53 A 2 2 0 0 1 9.36 8.64 L 8.09 9.91 A 16 16 0 0 0 14.09 15.91 L 15.36 14.64 A 2 2 0 0 1 17.47 14.19 A 12.84 12.84 0 0 0 20.28 14.89 A 2 2 0 0 1 22 16.92 Z';
const xs = [14, 17.5, 21];

const dots = {};
xs.forEach((x, i) => {
  dots[`d${i}`] = { d: circle(x, 5.5, 1), fill: 1, origin: [x, 5.5], scale: 0, opacity: 0, waiting: { scale: 1, opacity: 1 } };
});

export default registerMorpCon(defineMorpCon({
  name: 'call-waiting',
  title: 'Call Waiting',
  category: 'messaging',
  tier: 'paid',
  tags: ['call waiting', 'second call', 'incoming', 'phone', 'hold', 'switch'],
  states: ['idle', 'waiting'],
  duration: 520,
  parts: {
    handset: { d: handset, origin: [12, 12] },
    ...dots,
  },
  transitions: {
    'idle>waiting': {
      handset: { span: 0.6, wiggle: 6 },
      ...Object.fromEntries(Object.keys(dots).map((k, i) => [k, { delay: 0.2 + i * 0.12, span: 0.55, ease: 'outBack' }])),
    },
    'waiting>idle': Object.fromEntries(Object.keys(dots).map((k, i) => [k, { delay: (2 - i) * 0.1, span: 0.5 }])),
  },
  loops: {
    waiting: (t) => Object.fromEntries(Object.keys(dots).map((k, i) => [k, { opacity: 0.35 + 0.65 * Math.max(0, Math.cos(t / 220 - i * 1.1)) }])),
  },
}));
