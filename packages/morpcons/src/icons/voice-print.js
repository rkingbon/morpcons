/** @mc-source  Voice ID: idle → listening → verified — the waveform bars bounce, then line up end to end into a check. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, rect } from '../shapes.js';

const xs = [6.75, 10.25, 13.75, 17.25];
const idleH = [2, 5, 3.5, 1.5];
const listenH = [4, 2.5, 5.5, 3];
// four pieces of one check stroke
const C = [[7, 12.5], [10.5, 16], [17, 9.5]];
const L1 = Math.hypot(3.5, 3.5), L2 = Math.hypot(6.5, 6.5), LT = L1 + L2;
const at = (s) => {
  const d = s * LT;
  if (d <= L1) { const k = d / L1; return [C[0][0] + 3.5 * k, C[0][1] + 3.5 * k]; }
  const k = (d - L1) / L2;
  return [C[1][0] + 6.5 * k, C[1][1] - 6.5 * k];
};
const bars = {};
xs.forEach((x, i) => {
  const [ax, ay] = at(i / 4);
  const [bx, by] = at((i + 1) / 4);
  bars[`b${i}`] = {
    d: line(x, 12 - idleH[i], x, 12 + idleH[i]),
    origin: [x, 12],
    listening: { d: line(x, 12 - listenH[i], x, 12 + listenH[i]) },
    verified: { d: line(ax, ay, bx, by) },
  };
});

export default registerMorpCon(defineMorpCon({
  name: 'voice-print',
  title: 'Voice ID',
  category: 'identity',
  tier: 'paid',
  tags: ['voice id', 'voice print', 'speaker recognition', 'biometric', 'verify', 'voice'],
  states: ['idle', 'listening', 'verified'],
  revert: { verified: 1700 },
  duration: 560,
  parts: {
    frame: { d: rect(2.5, 2.5, 19, 19, 5) },
    ...bars,
  },
  loops: {
    listening: (t) => Object.fromEntries(xs.map((_, i) => [`b${i}`, { y: 0.8 * Math.sin(t / 140 + i * 1.3) }])),
  },
  transitions: {
    'idle>listening': Object.fromEntries(xs.map((_, i) => [`b${i}`, { delay: i * 0.06, span: 0.7, ease: 'outBack' }])),
    'listening>verified': {
      ...Object.fromEntries(xs.map((_, i) => [`b${i}`, { delay: i * 0.05, span: 0.75, ease: 'outBack' }])),
      frame: { delay: 0.6, span: 0.4, pop: 0.05 },
    },
    'verified>idle': Object.fromEntries(xs.map((_, i) => [`b${i}`, { delay: (3 - i) * 0.05, span: 0.75 }])),
  },
}));
