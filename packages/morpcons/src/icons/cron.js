/** @mc-source  Cron Job: idle ↔ scheduled — the minute hand sweeps a full turn and the dial opens into a repeat arrow. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, arcHead, line } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'cron',
  title: 'Cron Job',
  category: 'developer',
  tier: 'paid',
  tags: ['cron', 'schedule', 'job', 'recurring', 'task', 'timer'],
  states: ['idle', 'scheduled'],
  duration: 620,
  parts: {
    dial: { d: arc(12, 12, 9, -90, 270), scheduled: { d: arc(12, 12, 9, -40, 270) } },
    head: { d: arcHead(12, 12, 9, 270, 3.2), opacity: 0, scheduled: { opacity: 1 } },
    minute: { d: line(12, 12, 12, 7), scheduled: { rotate: 360 } },
    hour: { d: line(12, 12, 15, 14) },
  },
  transitions: {
    'idle>scheduled': { minute: { ease: 'inOut' }, dial: { delay: 0.2, span: 0.6 }, head: { delay: 0.5, span: 0.5, pop: 0.25 } },
    'scheduled>idle': { head: { span: 0.35 }, dial: { delay: 0.15, span: 0.6 }, minute: { ease: 'inOut' } },
  },
}));
