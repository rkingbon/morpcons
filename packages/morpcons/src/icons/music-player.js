/** @mc-source  Music Player: idle ↔ playing — the screen lights up and a dot sets off round the click wheel. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, rect } from '../shapes.js';

const W = [12, 16];

export default registerMorpCon(defineMorpCon({
  name: 'music-player',
  title: 'Music Player',
  category: 'hardware',
  tier: 'paid',
  tags: ['music player', 'mp3', 'ipod', 'portable', 'audio', 'device'],
  states: ['idle', 'playing'],
  duration: 540,
  parts: {
    body: { d: rect(5.5, 2.5, 13, 19, 3) },
    screen: { d: rect(8, 5, 8, 5.5, 1) },
    glow: { d: rect(11, 7.25, 2, 1, 0.5), fill: 1, opacity: 0, playing: { d: rect(9.5, 6.5, 5, 2.5, 0.5), opacity: 1 } },
    wheel: { d: circle(W[0], W[1], 2.75) },
    dot: { d: circle(W[0], W[1] - 2.75, 0.9), fill: 1, origin: W, opacity: 0, scale: 0, playing: { opacity: 1, scale: 1, rotate: 90 } },
  },
  transitions: {
    'idle>playing': { glow: { span: 0.55, ease: 'outBack' }, dot: { delay: 0.2, span: 0.8, ease: 'out' } },
    'playing>idle': { dot: { span: 0.5 }, glow: { delay: 0.2, span: 0.6, ease: 'in' } },
  },
  loops: {
    playing: (t) => ({ dot: { rotate: t * 0.18 } }),
  },
}));
