/** @mc-source  Mono Audio: stereo ↔ mono — two outward-facing speakers slide together and merge into one centred speaker with a single wave. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, polygon } from '../shapes.js';

// Speaker: box back, box front, cone top, cone bottom, box front, box back.
const spk = (x, dir, h = 1) => polygon(
  [x, 12 - 2.5 * h], [x + dir * 2.5, 12 - 2.5 * h], [x + dir * 6, 12 - 5.5 * h],
  [x + dir * 6, 12 + 5.5 * h], [x + dir * 2.5, 12 + 2.5 * h], [x, 12 + 2.5 * h],
);
const W = [14.5, 12];

export default registerMorpCon(defineMorpCon({
  name: 'audio-mono',
  title: 'Mono Audio',
  category: 'inclusive',
  tier: 'paid',
  tags: ['mono audio', 'stereo', 'hearing', 'sound', 'channels', 'audio settings'],
  states: ['stereo', 'mono'],
  duration: 560,
  parts: {
    left: { d: spk(9, -1, 0.8), mono: { d: spk(12.5, -1), opacity: 0 } },
    right: { d: spk(15, 1, 0.8), mono: { d: spk(6.5, 1) } },
    wave: { d: arc(W[0], W[1], 4, -50, 50), origin: W, draw: 0, opacity: 0, mono: { d: arc(W[0], W[1], 4.5, -50, 50), draw: 1, opacity: 1 } },
  },
  transitions: {
    'stereo>mono': { left: { span: 0.6, ease: 'in' }, right: { span: 0.75, ease: 'inOut' }, wave: { delay: 0.6, span: 0.4, ease: 'out' } },
    'mono>stereo': { wave: { span: 0.3 }, left: { delay: 0.3, span: 0.7, ease: 'out' }, right: { delay: 0.15, span: 0.85, ease: 'outBack' } },
  },
}));
