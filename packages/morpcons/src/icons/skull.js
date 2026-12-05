/** @mc-source  Skull: idle ↔ defeated — the eye sockets swap for crosses and the jaw drops open. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, poly } from '../shapes.js';

const cranium = 'M 12 2.5 C 7.2 2.5 4 5.8 4 10 C 4 12.6 5 14.4 7 15.4 L 7 17 L 17 17 L 17 15.4 C 19 14.4 20 12.6 20 10 C 20 5.8 16.8 2.5 12 2.5 Z';
const jaw = 'M 7.5 18.8 C 7.5 19.6 8.1 20.2 8.9 20.2 L 15.1 20.2 C 15.9 20.2 16.5 19.6 16.5 18.8';
const drop = { defeated: { y: 1.5 } };
const cross = (cx, cy) => `${line(cx - 1.6, cy - 1.6, cx + 1.6, cy + 1.6)} ${line(cx + 1.6, cy - 1.6, cx - 1.6, cy + 1.6)}`;
const socket = (cx) => circle(cx, 10.4, 1.8);

export default registerMorpCon(defineMorpCon({
  name: 'skull',
  title: 'Skull',
  category: 'games',
  tier: 'paid',
  tags: ['skull', 'game', 'over', 'death', 'defeat'],
  states: ['idle', 'defeated'],
  duration: 500,
  parts: {
    cranium: { d: cranium },
    eyeL: { d: socket(8.6), origin: [8.6, 10.4], fill: 1, defeated: { scale: 0.2, opacity: 0 } },
    eyeR: { d: socket(15.4), origin: [15.4, 10.4], fill: 1, defeated: { scale: 0.2, opacity: 0 } },
    xL: { d: cross(8.6, 10.4), draw: 0, defeated: { draw: 1 } },
    xR: { d: cross(15.4, 10.4), draw: 0, defeated: { draw: 1 } },
    nose: { d: poly([11.2, 14.4], [12, 13.2], [12.8, 14.4]) },
    jaw: { d: jaw, ...drop },
    toothL: { d: line(10.5, 17, 10.5, 18.8), defeated: { d: line(10.5, 18.5, 10.5, 20.3) } },
    toothR: { d: line(13.5, 17, 13.5, 18.8), defeated: { d: line(13.5, 18.5, 13.5, 20.3) } },
  },
  transitions: {
    'idle>defeated': {
      eyeL: { span: 0.4 }, eyeR: { span: 0.4 },
      xL: { delay: 0.3, span: 0.5, ease: 'out' }, xR: { delay: 0.4, span: 0.5, ease: 'out' },
      jaw: { delay: 0.2, span: 0.8, ease: 'spring' }, toothL: { delay: 0.2, span: 0.8, ease: 'spring' }, toothR: { delay: 0.2, span: 0.8, ease: 'spring' },
    },
    'defeated>idle': { xL: { span: 0.4 }, xR: { span: 0.4 }, eyeL: { delay: 0.3, span: 0.6, ease: 'outBack' }, eyeR: { delay: 0.3, span: 0.6, ease: 'outBack' } },
  },
}));
