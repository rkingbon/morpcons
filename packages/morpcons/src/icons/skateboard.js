/** @mc-source  Skateboard: idle ↔ rolling — the board pops its nose into an ollie, wheels spin and speed lines trail behind. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line } from '../shapes.js';

const PIVOT = [8, 17.5];
const BOARD = ['deck', 'wheelF', 'wheelB'];
const pop = (rotate) => ({ origin: PIVOT, rotate });

export default registerMorpCon(defineMorpCon({
  name: 'skateboard',
  title: 'Skateboard',
  category: 'fitness',
  tier: 'paid',
  tags: ['skateboard', 'skate', 'board', 'street', 'trick'],
  states: ['idle', 'rolling'],
  duration: 600,
  parts: {
    deck: { d: 'M 3 9.5 Q 4 13 7.5 13 L 16.5 13 Q 20 13 21 9.5', ...pop(0), rolling: { rotate: -12 } },
    wheelF: { d: circle(16, 17.5, 2), ...pop(0), rolling: { rotate: -12 } },
    wheelB: { d: circle(8, 17.5, 2), ...pop(0), rolling: { rotate: -12 } },
    z1: { d: line(1.5, 17, 4, 17), draw: 0, opacity: 0, rolling: { draw: 1, opacity: 1 } },
    z2: { d: line(1.5, 20.5, 4.5, 20.5), draw: 0, opacity: 0, rolling: { draw: 1, opacity: 1 } },
  },
  transitions: {
    'idle>rolling': {
      ...Object.fromEntries(BOARD.map((k) => [k, { span: 0.6, ease: 'outBack' }])),
      z1: { delay: 0.4, span: 0.5, ease: 'out' },
      z2: { delay: 0.5, span: 0.5, ease: 'out' },
    },
    'rolling>idle': {
      z1: { span: 0.3 },
      z2: { span: 0.3 },
      ...Object.fromEntries(BOARD.map((k) => [k, { delay: 0.2, span: 0.8, ease: 'outBack' }])),
    },
  },
}));
