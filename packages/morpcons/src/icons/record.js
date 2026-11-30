/** @mc-source  Record: idle ↔ recording — the inner dot swells, fills and pulses. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'record',
  title: 'Record',
  category: 'audio-video',
  tier: 'paid',
  tags: ['record', 'recording', 'rec', 'capture', 'live', 'video', 'audio', 'dot'],
  states: ['idle', 'recording'],
  duration: 460,
  parts: {
    ring: { d: circle(12, 12, 9) },
    dot: { d: circle(12, 12, 3.5), recording: { d: circle(12, 12, 4.5), fill: 1 } },
  },
  transitions: {
    'idle>recording': { dot: { ease: 'outBack', pop: 0.2 }, ring: { pop: 0.05 } },
  },
  loops: {
    recording: (t) => ({ dot: { scale: 1 + 0.12 * Math.sin(t / 220), opacity: 0.8 + 0.2 * Math.cos(t / 220) } }),
  },
}));
