/** @mc-source  Board Game: idle ↔ moving — the pawn hops along the track from the first square to the last, which lights up as it lands. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, rect } from '../shapes.js';

const pawnX = 5.25;
const pawn = `M ${pawnX - 3.2} 14 C ${pawnX - 3.2} 12 ${pawnX - 1.4} 10.8 ${pawnX - 1.1} 8.8 L ${pawnX + 1.1} 8.8 C ${pawnX + 1.4} 10.8 ${pawnX + 3.2} 12 ${pawnX + 3.2} 14 Z`;
const step = 13.5;

export default registerMorpCon(defineMorpCon({
  name: 'board-game',
  title: 'Board Game',
  category: 'games',
  tier: 'paid',
  tags: ['board', 'game', 'pawn', 'tabletop', 'family'],
  states: ['idle', 'moving'],
  duration: 620,
  parts: {
    sq1: { d: rect(2.5, 16, 5.5, 5.5, 1) },
    sq2: { d: rect(9.25, 16, 5.5, 5.5, 1) },
    sq3: { d: rect(16, 16, 5.5, 5.5, 1), moving: { fill: 1 } },
    head: { d: circle(pawnX, 5.6, 2.4), moving: { x: step } },
    pawn: { d: pawn, moving: { x: step } },
  },
  transitions: {
    'idle>moving': {
      head: { span: 0.8, ease: 'inOut', hop: 4 }, pawn: { span: 0.8, ease: 'inOut', hop: 4 },
      sq3: { delay: 0.75, span: 0.25, ease: 'out' },
    },
    'moving>idle': {
      sq3: { span: 0.3 },
      head: { delay: 0.1, span: 0.9, ease: 'inOut', hop: 4 }, pawn: { delay: 0.1, span: 0.9, ease: 'inOut', hop: 4 },
    },
  },
}));
