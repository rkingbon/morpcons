/** @mc-source  Screen Record: idle ↔ recording — the dot inside the monitor swells, fills and pulses. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, rect } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'screen-record',
  title: 'Screen Record',
  category: 'audio-video',
  tier: 'paid',
  tags: ['screen', 'record', 'capture', 'recording'],
  states: ['idle', 'recording'],
  duration: 460,
  parts: {
    screen: { d: rect(2, 3, 20, 14, 2) },
    stand: { d: line(12, 17, 12, 21) },
    base: { d: line(8, 21, 16, 21) },
    dot: { d: circle(12, 10, 2.8), origin: [12, 10], recording: { d: circle(12, 10, 3.3), fill: 1 } },
  },
  transitions: { 'idle>recording': { dot: { ease: 'outBack', pop: 0.2 } } },
  loops: { recording: (t) => ({ dot: { scale: 1 + 0.12 * Math.sin(t / 220), opacity: 0.8 + 0.2 * Math.cos(t / 220) } }) },
}));
