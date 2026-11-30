/** @mc-source  Equalizer: paused ↔ playing — the level bars rise and bounce out of phase. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, rect } from '../shapes.js';

// Bars are long strokes that slide up and down behind a cut at the baseline (y = 20).
const xs = [4.5, 9.5, 14.5, 19.5];
const rest = [10, 6, 8, 11]; // y offsets when paused (top at 4 + y)
const play = [5, 1.5, 3.5, 6.5]; // y offsets when playing
const amp = [2.5, 3, 2.5, 2.5];
const speed = [150, 120, 170, 135];

const bars = {};
xs.forEach((x, i) => {
  // The mask lives in the bar's (translated) space, so it moves the opposite way to stay put.
  bars[`m${i}`] = { role: 'mask', d: rect(-4, 20, 32, 30), fill: 1, maskWidth: 0, y: -rest[i], playing: { y: -play[i] } };
  bars[`b${i}`] = { d: line(x, 4, x, 24), mask: `m${i}`, y: rest[i], playing: { y: play[i] } };
});

export default registerMorpCon(defineMorpCon({
  name: 'equalizer',
  title: 'Equalizer',
  category: 'audio-video',
  tier: 'paid',
  tags: ['equalizer', 'audio', 'levels', 'music', 'playing', 'paused', 'sound', 'visualizer', 'bars'],
  states: ['paused', 'playing'],
  duration: 480,
  parts: {
    ...bars,
  },
  timing: Object.fromEntries(
    xs.flatMap((_, i) => ['b', 'm'].map((k) => [`${k}${i}`, { delay: i * 0.06, span: 1 - i * 0.06, ease: 'outBack' }])),
  ),
  loops: {
    playing: (t) =>
      Object.fromEntries(
        xs.flatMap((_, i) => {
          const y = amp[i] * Math.sin(t / speed[i] + i * 1.7);
          return [[`b${i}`, { y }], [`m${i}`, { y: -y }]];
        }),
      ),
  },
}));
