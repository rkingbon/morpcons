/** @mc-source  Clock: the minute hand whirls round four times while the hour hand makes one slow turn. */
import { defineLoader, registerLoader } from '../loader.js';
import { circle, line } from '../shapes.js';

export default registerLoader(defineLoader({
  name: 'clock',
  title: 'Clock',
  category: 'spinners',
  tier: 'paid',
  tags: ['clock', 'time', 'wait', 'hands', 'watch', 'pending'],
  duration: 4800,
  still: 0.1,
  parts: {
    face: { d: circle(12, 12, 9) },
    hour: { d: line(12, 12, 12, 8) },
    minute: { d: line(12, 12, 12, 5.5) },
  },
  frame(p) {
    return {
      hour: { rotate: p * 360 },
      minute: { rotate: p * 360 * 4 },
    };
  },
}));
