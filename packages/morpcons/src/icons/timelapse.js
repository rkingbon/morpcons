/** @mc-source  Timelapse: idle ↔ recording — the record dot fills and the ticks around the ring light one after another, then keep chasing. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, polar } from '../shapes.js';

const N = 12;
const ticks = {};
const timing = {};
for (let i = 0; i < N; i++) {
  const a = -90 + i * 30;
  ticks[`t${i}`] = { d: line(...polar(12, 12, 8, a), ...polar(12, 12, 9.6, a)), opacity: 0.35, recording: { opacity: 1 } };
  timing[`t${i}`] = { delay: i * 0.05, span: 0.4, ease: 'out' };
}

export default registerMorpCon(defineMorpCon({
  name: 'timelapse',
  title: 'Timelapse',
  category: 'camera',
  tier: 'paid',
  tags: ['timelapse', 'interval', 'video', 'hyperlapse'],
  states: ['idle', 'recording'],
  duration: 800,
  parts: {
    dot: { d: circle(12, 12, 2.2), origin: [12, 12], recording: { fill: 1 } },
    ...ticks,
  },
  timing: { dot: { span: 0.4, pop: 0.25 }, ...timing },
  loops: {
    recording: (t) => {
      const head = (t / 1800) % 1;
      const out = {};
      for (let i = 0; i < N; i++) out[`t${i}`] = { opacity: 0.35 + 0.65 * Math.pow(1 - ((head - i / N + 1) % 1), 2) };
      return out;
    },
  },
}));
