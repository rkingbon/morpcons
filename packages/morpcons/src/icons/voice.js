/** @mc-source  Voice: idle ↔ listening — the waveform bars come alive and bounce while listening. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line } from '../shapes.js';

// Each bar = two overlapping halves. Moving the halves apart (loop y offsets)
// stretches the bar without scaling the stroke. O = overlap = max stretch per side.
const O = 3;
const X = [4, 8, 12, 16, 20];
const IDLE = [3, 4.5, 6, 4.5, 3];
const LIVE = [3.5, 5.5, 4, 6, 3.5];

const parts = {};
X.forEach((x, i) => {
  parts[`t${i}`] = { d: line(x, 12 - IDLE[i], x, 12 + O), listening: { d: line(x, 12 - LIVE[i], x, 12 + O) } };
  parts[`b${i}`] = { d: line(x, 12 - O, x, 12 + IDLE[i]), listening: { d: line(x, 12 - O, x, 12 + LIVE[i]) } };
});

export default registerMorpCon(defineMorpCon({
  name: 'voice',
  title: 'Voice',
  category: 'ai',
  tier: 'paid',
  tags: ['voice', 'audio', 'waveform', 'speech', 'dictation', 'listening', 'microphone', 'sound'],
  states: ['idle', 'listening'],
  duration: 420,
  parts,
  timing: Object.fromEntries(Object.keys(parts).map((k) => [k, { delay: Number(k.slice(1)) * 0.06, span: 0.76, ease: 'outBack' }])),
  loops: {
    listening: (t) => {
      const out = {};
      X.forEach((_, i) => {
        const a = (O / 2) * (1 - Math.cos((t / 520 + i * 0.27 + (i % 2) * 0.4) * Math.PI * 2)) * 0.95;
        out[`t${i}`] = { y: -a };
        out[`b${i}`] = { y: a };
      });
      return out;
    },
  },
}));
