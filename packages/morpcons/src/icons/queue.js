/** @mc-source  Queue: empty ↔ busy — jobs slide into the channel and line up; while busy the front job keeps leaving on the right. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { rect } from '../shapes.js';

const job = (x) => rect(x, 10, 1, 4, 0.5);
const step = 5.5;

export default registerMorpCon(defineMorpCon({
  name: 'queue',
  title: 'Queue',
  category: 'developer',
  tier: 'paid',
  tags: ['queue', 'jobs', 'messages', 'buffer', 'worker', 'fifo'],
  states: ['empty', 'busy'],
  duration: 560,
  parts: {
    tube: { d: rect(2.5, 6.5, 19, 11, 3) },
    j0: { d: job(6), opacity: 0, x: -3, busy: { opacity: 1, x: 0 } },
    j1: { d: job(11.5), opacity: 0, x: -3, busy: { opacity: 1, x: 0 } },
    j2: { d: job(17), opacity: 0, x: -3, busy: { opacity: 1, x: 0 } },
  },
  loops: {
    // Conveyor: every cycle the jobs shift one slot right; the front job fades out on the
    // right and comes back in on the left, so the row is identical after each step.
    busy: (t) => {
      const n = Math.floor(t / 1300);
      const raw = (t / 1300) % 1;
      const p = raw < 0.45 ? 0 : 0.5 - 0.5 * Math.cos(((raw - 0.45) / 0.55) * Math.PI);
      const out = {};
      ['j0', 'j1', 'j2'].forEach((k, i) => {
        const slot = (i + n) % 3;
        const base = (slot - i) * step;
        if (slot < 2) out[k] = { x: base + p * step };
        else if (p < 0.5) out[k] = { x: base + p * step, opacity: 1 - 2 * p };
        else out[k] = { x: base - 3 * step + p * step, opacity: 2 * p - 1 };
      });
      return out;
    },
  },
  transitions: {
    'empty>busy': { j2: { span: 0.6, ease: 'out' }, j1: { delay: 0.2, span: 0.6, ease: 'out' }, j0: { delay: 0.4, span: 0.6, ease: 'out' } },
    'busy>empty': { j2: { span: 0.5 }, j1: { delay: 0.15, span: 0.5 }, j0: { delay: 0.3, span: 0.5 } },
  },
}));
