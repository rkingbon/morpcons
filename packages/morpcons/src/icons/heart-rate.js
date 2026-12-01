/** @mc-source  Heart Rate: resting ↔ active — the ECG trace through the heart spikes higher and the heart beats faster. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { poly } from '../shapes.js';

const heart =
  'M 12 20 C 12 20 3 14.6 3 8.6 C 3 5.6 5.4 3.6 8 3.6 C 9.8 3.6 11.2 4.6 12 6 C 12.8 4.6 14.2 3.6 16 3.6 C 18.6 3.6 21 5.6 21 8.6 C 21 14.6 12 20 12 20 Z';

// ECG trace across the heart; same 7 points in both states, the spikes just grow.
const ecg = (lo, hi) => poly([3.4, 12], [8, 12], [9.3, 12 - lo], [11, 12 + hi], [13, 12 - hi], [14.5, 12], [20.6, 12]);

export default registerMorpCon(defineMorpCon({
  name: 'heart-rate',
  title: 'Heart Rate',
  category: 'health',
  tier: 'free',
  tags: ['heart', 'rate', 'pulse', 'ecg', 'bpm', 'cardio'],
  states: ['resting', 'active'],
  duration: 520,
  parts: {
    heart: { d: heart, origin: [12, 12] },
    ecg: { d: ecg(1.2, 2.2), active: { d: ecg(2.8, 5) } },
  },
  loops: {
    // quick double beat, ~120 bpm
    active: (t) => {
      const p = (t % 500) / 500;
      const beat = Math.exp(-Math.pow((p - 0.1) / 0.06, 2)) + 0.6 * Math.exp(-Math.pow((p - 0.32) / 0.06, 2));
      return { heart: { scale: 1 + 0.05 * beat }, ecg: { scale: 1 + 0.05 * beat } };
    },
  },
  transitions: {
    'resting>active': { heart: { pop: 0.08 }, ecg: { ease: 'outBack' } },
    'active>resting': { ecg: { ease: 'inOut' } },
  },
}));
