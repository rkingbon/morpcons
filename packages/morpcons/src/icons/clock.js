/** @mc-source  Clock: idle ↔ running — the hands spin, the minute hand fast and the hour hand slow. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'clock',
  title: 'Clock',
  category: 'data',
  tier: 'free',
  tags: ['clock', 'time', 'hours', 'schedule', 'history', 'running', 'watch', 'pending'],
  states: ['idle', 'running'],
  duration: 520,
  parts: {
    face: { d: circle(12, 12, 9) },
    minute: { d: line(12, 12, 12, 6.5), running: { rotate: 90 } },
    hour: { d: line(12, 12, 15, 13.5), running: { rotate: 30 } },
  },
  loops: {
    running: (t) => ({ minute: { rotate: t * 0.3 }, hour: { rotate: t * 0.025 } }),
  },
  timing: { minute: { ease: 'outBack' }, hour: { ease: 'outBack', delay: 0.1, span: 0.9 } },
  transitions: { 'idle>running': { face: { pop: 0.05 } } },
}));
