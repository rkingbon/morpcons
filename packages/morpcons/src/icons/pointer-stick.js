/** @mc-source  Teacher Pointer: idle ↔ pointing — the long pointer swings up from its handle to tap the dot on the board, which pulses. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, rect } from '../shapes.js';

const H = [21, 21];
const D = [7, 7.5];

export default registerMorpCon(defineMorpCon({
  name: 'pointer-stick',
  title: 'Teacher Pointer',
  category: 'learning',
  tier: 'paid',
  tags: ['pointer', 'teacher', 'explain', 'board', 'lesson'],
  states: ['idle', 'pointing'],
  duration: 560,
  parts: {
    board: { d: rect(2, 2.5, 15, 12, 2) },
    text: { d: line(11, 6.5, 13.5, 6.5) },
    dot: { d: circle(D[0], D[1], 1.3), fill: 1, origin: D, pointing: { d: circle(D[0], D[1], 1.6) } },
    stick: { d: line(H[0], H[1], 9.2, 9.7), origin: H, rotate: -42, pointing: { rotate: 0 } },
  },
  loops: {
    pointing: (t) => ({ dot: { scale: 1 + 0.18 * Math.max(0, Math.sin(t * 0.006)) } }),
  },
  transitions: {
    'idle>pointing': {
      stick: { span: 0.75, ease: 'outBack' },
      dot: { delay: 0.6, span: 0.4, pop: 0.3 },
    },
    'pointing>idle': { stick: { span: 0.8, ease: 'inOut' }, dot: { span: 0.4 } },
  },
}));
