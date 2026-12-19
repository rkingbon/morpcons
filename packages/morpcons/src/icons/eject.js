/** @mc-source  Eject: idle ↔ ejected — the triangle lifts clear of the bar and fills, like a disc popping out. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, polygon } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'eject',
  title: 'Eject',
  category: 'audio-video',
  tier: 'free',
  tags: ['eject', 'disc', 'remove', 'media'],
  states: ['idle', 'ejected'],
  duration: 520,
  parts: {
    tri: { d: polygon([12, 6], [19.5, 14.5], [4.5, 14.5]), origin: [12, 11], ejected: { y: -3.5, fill: 1 } },
    bar: { d: line(4.5, 19, 19.5, 19), ejected: { d: line(4.5, 19.5, 19.5, 19.5) } },
  },
  timing: { tri: { ease: 'outBack' }, bar: { span: 0.4 } },
}));
