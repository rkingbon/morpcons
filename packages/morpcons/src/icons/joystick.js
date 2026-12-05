/** @mc-source  Joystick: center ↔ tilted — the stick leans over on its pivot while the fire button presses down. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, rect } from '../shapes.js';

const pivot = [12, 16];

export default registerMorpCon(defineMorpCon({
  name: 'joystick',
  title: 'Joystick',
  category: 'games',
  tier: 'free',
  tags: ['joystick', 'arcade', 'stick', 'control', 'retro'],
  states: ['center', 'tilted'],
  duration: 460,
  parts: {
    base: { d: rect(3.5, 16, 17, 5, 2) },
    stick: { d: line(12, 16, 12, 9), origin: pivot, tilted: { rotate: -24 } },
    ball: { d: circle(12, 6.5, 3), origin: pivot, tilted: { rotate: -24 } },
    button: {
      d: 'M 15.5 16 L 15.5 14 L 18.5 14 L 18.5 16',
      tilted: { d: 'M 15.5 16 L 15.5 15.4 L 18.5 15.4 L 18.5 16' },
    },
  },
  timing: {
    stick: { ease: 'outBack' },
    ball: { ease: 'outBack' },
    button: { span: 0.5, ease: 'out' },
  },
  transitions: {
    'tilted>center': { stick: { ease: 'spring' }, ball: { ease: 'spring' }, button: { delay: 0.3, span: 0.5 } },
  },
}));
