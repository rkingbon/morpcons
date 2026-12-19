/** @mc-source  Projector: off ↔ on — a beam cone spreads out from the lens while the reels spin. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, polygon, rect } from '../shapes.js';

const R1 = [6, 6.5], R2 = [12, 6.5];
const beam = (s) => polygon([17, 12.5], [17 + 5 * s, 12.5 - 3.5 * s], [17 + 5 * s, 16.5 + 3.5 * s], [17, 16.5]);

export default registerMorpCon(defineMorpCon({
  name: 'projector',
  title: 'Projector',
  category: 'audio-video',
  tier: 'paid',
  tags: ['projector', 'cinema', 'presentation', 'beam'],
  states: ['off', 'on'],
  duration: 600,
  parts: {
    body: { d: rect(2.5, 10.5, 12.5, 8.5, 2) },
    lens: { d: rect(15, 12.5, 2, 4, 0.5) },
    reel1: { d: circle(R1[0], R1[1], 2.8) + ' ' + line(R1[0], 5, R1[0], 8), origin: R1 },
    reel2: { d: circle(R2[0], R2[1], 2.8) + ' ' + line(R2[0], 5, R2[0], 8), origin: R2 },
    beam: { d: beam(0), opacity: 0, on: { d: beam(1), opacity: 1 } },
  },
  timing: { beam: { span: 0.7, ease: 'out' }, reel1: { span: 1 }, reel2: { span: 1 } },
  loops: { on: (t) => ({ reel1: { rotate: t / 6 }, reel2: { rotate: t / 6 } }) },
}));
