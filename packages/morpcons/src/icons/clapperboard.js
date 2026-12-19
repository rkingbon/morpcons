/** @mc-source  Clapperboard: open ↔ clap — the striped clapper stick snaps shut onto the slate, which jolts. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, rect } from '../shapes.js';

const H = [3, 11];
const stick = [rect(3, 7.5, 18, 3.5, 1), line(8.5, 7.5, 6.5, 11), line(13.5, 7.5, 11.5, 11), line(18.5, 7.5, 16.5, 11)].join(' ');

export default registerMorpCon(defineMorpCon({
  name: 'clapperboard',
  title: 'Clapperboard',
  category: 'audio-video',
  tier: 'paid',
  tags: ['clapperboard', 'film', 'action', 'take'],
  states: ['open', 'clap'],
  duration: 520,
  parts: {
    board: { d: rect(3, 12.5, 18, 8.5, 2), origin: [12, 21] },
    stick: { d: stick, origin: H, rotate: -16, clap: { rotate: 0 } },
  },
  transitions: {
    'open>clap': { stick: { span: 0.4, ease: 'in' }, board: { delay: 0.4, span: 0.6, shake: 0.8 } },
    'clap>open': { stick: { span: 0.8, ease: 'outBack' } },
  },
}));
