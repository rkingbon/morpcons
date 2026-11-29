/** @mc-source  Ticks: twelve radial ticks; a bright leader sweeps round and the rest fade out behind it. */
import { defineLoader, registerLoader } from '../loader.js';
import { line, polar } from '../shapes.js';

const N = 12;
const RISE = 0.04; // fraction of the cycle a tick takes to light up

export default registerLoader(defineLoader({
  name: 'ticks',
  title: 'Ticks',
  category: 'spinners',
  tier: 'free',
  tags: ['spinner', 'ios', 'ticks', 'radial', 'activity', 'loading'],
  duration: 1000,
  still: 0.5,
  parts: Object.fromEntries(Array.from({ length: N }, (_, i) => {
    const a = -90 + i * (360 / N);
    return [`t${i}`, { d: line(...polar(12, 12, 5, a), ...polar(12, 12, 9, a)) }];
  })),
  frame(p) {
    const out = {};
    for (let i = 0; i < N; i++) {
      // How long ago the leader passed this tick (0 = just now, → 1 = a full turn ago).
      const d = (((p - i / N) % 1) + 1) % 1;
      const b = d < RISE ? d / RISE : Math.pow((1 - d) / (1 - RISE), 2.2);
      out[`t${i}`] = { opacity: 0.16 + 0.84 * b };
    }
    return out;
  },
}));
