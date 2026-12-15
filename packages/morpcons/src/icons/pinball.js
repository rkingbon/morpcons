/** @mc-source  Pinball: idle → bumping — the flipper kicks up, the ball shoots off it and rebounds off the round bumper as it flashes. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'pinball',
  title: 'Pinball',
  category: 'games',
  tier: 'paid',
  tags: ['pinball', 'arcade', 'flipper', 'ball', 'table'],
  states: ['idle', 'bumping'],
  duration: 620,
  parts: {
    bumper: { d: circle(15.5, 8, 4), origin: [15.5, 8] },
    core: { d: circle(15.5, 8, 1.2), fill: 1, origin: [15.5, 8] },
    flipper: { d: `${circle(4.5, 17, 1.5)} ${line(6, 17.6, 13, 20.5)}`, origin: [4.5, 17], bumping: { rotate: -32 } },
    ball: { d: circle(13.5, 15.5, 1.8), fill: 1, bumping: { d: circle(6.5, 6.5, 1.8) } },
  },
  transitions: {
    'idle>bumping': {
      flipper: { span: 0.3, ease: 'out' },
      ball: { delay: 0.15, span: 0.7, ease: 'out' },
      bumper: { delay: 0.35, span: 0.35, pop: 0.15 },
      core: { delay: 0.35, span: 0.35, pop: 0.6 },
    },
    'bumping>idle': { ball: { span: 0.7, ease: 'inOut' }, flipper: { delay: 0.5, span: 0.5, ease: 'outBack' } },
  },
}));
