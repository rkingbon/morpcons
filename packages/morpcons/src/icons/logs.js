/** @mc-source  Logs: idle ↔ streaming — the log lines scroll up a row, the top one fades off and a new line types in at the bottom. */
import { defineMorpCon, registerMorpCon } from '../core.js';

// One log row: a level marker dot, then the message.
const row = (y, end) => `M 4 ${y} L 4.01 ${y} M 7.5 ${y} L ${end} ${y}`;
const ys = [5, 10, 15, 20];

export default registerMorpCon(defineMorpCon({
  name: 'logs',
  title: 'Logs',
  category: 'developer',
  tier: 'free',
  tags: ['logs', 'console', 'output', 'events', 'stream', 'debug'],
  states: ['idle', 'streaming'],
  duration: 560,
  parts: {
    r0: { d: row(ys[0], 20), streaming: { y: -3, opacity: 0 } },
    r1: { d: row(ys[1], 15), streaming: { d: row(ys[0], 15) } },
    r2: { d: row(ys[2], 18), streaming: { d: row(ys[1], 18) } },
    r3: { d: row(ys[3], 13), streaming: { d: row(ys[2], 13) } },
    r4: { d: row(ys[3], 17), draw: 0, streaming: { draw: 1 } },
  },
  loops: {
    streaming: (t) => ({ r4: { opacity: 0.6 + 0.4 * Math.cos((t / 1000) * Math.PI * 2) } }),
  },
  transitions: {
    'idle>streaming': {
      r0: { span: 0.45 },
      r1: { delay: 0.05, span: 0.55 }, r2: { delay: 0.1, span: 0.55 }, r3: { delay: 0.15, span: 0.55 },
      r4: { delay: 0.5, span: 0.5, ease: 'linear' },
    },
    'streaming>idle': {
      r4: { span: 0.35 },
      r3: { delay: 0.2, span: 0.55 }, r2: { delay: 0.25, span: 0.55 }, r1: { delay: 0.3, span: 0.55 },
      r0: { delay: 0.5, span: 0.5 },
    },
  },
}));
