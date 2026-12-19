/** @mc-source  Metronome: idle ↔ ticking — the weighted arm tips over and swings side to side. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, polygon } from '../shapes.js';

const P = [12, 17];

export default registerMorpCon(defineMorpCon({
  name: 'metronome',
  title: 'Metronome',
  category: 'audio-video',
  tier: 'paid',
  tags: ['metronome', 'tempo', 'beat', 'bpm'],
  states: ['idle', 'ticking'],
  duration: 520,
  parts: {
    body: { d: polygon([9.5, 3], [14.5, 3], [19, 21], [5, 21]) },
    base: { d: line(6, 17, 18, 17) },
    arm: { d: line(12, 17, 12, 7) + ' ' + line(10.5, 10, 13.5, 10), origin: P, ticking: { rotate: 20 } },
  },
  timing: { arm: { ease: 'outBack' } },
  loops: { ticking: (t) => ({ arm: { rotate: 20 * (Math.cos(t / 150) - 1) } }) },
}));
