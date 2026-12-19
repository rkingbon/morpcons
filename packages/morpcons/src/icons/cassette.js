/** @mc-source  Cassette: stopped ↔ playing — the reels open a gap and both turn while the tape runs between them. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, poly, rect } from '../shapes.js';

const reel = (cx) => ({ d: circle(cx, 10.5, 2.2), origin: [cx, 10.5], playing: { draw: 0.8 } });

export default registerMorpCon(defineMorpCon({
  name: 'cassette',
  title: 'Cassette',
  category: 'audio-video',
  tier: 'paid',
  tags: ['cassette', 'tape', 'mixtape', 'retro'],
  states: ['stopped', 'playing'],
  duration: 520,
  parts: {
    body: { d: rect(2, 5, 20, 14, 2) },
    reelL: reel(8),
    reelR: reel(16),
    tape: { d: line(8, 12.7, 16, 12.7) },
    foot: { d: poly([6.5, 19], [8, 15.7], [16, 15.7], [17.5, 19]) },
  },
  timing: { reelL: { span: 0.6 }, reelR: { delay: 0.1, span: 0.6 } },
  loops: {
    playing: (t) => ({ reelL: { rotate: (t / 3) % 360 }, reelR: { rotate: (t / 3) % 360 } }),
  },
}));
