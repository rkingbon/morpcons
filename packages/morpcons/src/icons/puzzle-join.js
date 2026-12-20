/** @mc-source  Apart → Joined: two tilted puzzle pieces slide together and click into one square. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob } from '../shapes.js';

// Shared seam: the left piece's knob is exactly the right piece's socket.
const knob = [[12, 10.2, 0], [13.8, 9.4], [15.4, 12], [13.8, 14.6], [12, 13.8, 0]];
const left = [[4, 5, 0], [12, 5, 0], ...knob, [12, 19, 0], [4, 19, 0]];
const right = [[12, 5, 0], [20, 5, 0], [20, 19, 0], [12, 19, 0], ...knob.slice().reverse()];

export default registerMorpCon(defineMorpCon({
  name: 'puzzle-join',
  title: 'Puzzle to Joined',
  category: 'work',
  tier: 'paid',
  tags: ['puzzle', 'piece', 'join', 'connect', 'fit', 'teamwork', 'integration', 'match', 'solution'],
  states: ['apart', 'joined'],
  duration: 620,
  parts: {
    left: { d: blob(left), origin: [8, 12], x: -1.6, y: 1.4, rotate: -9, joined: { x: 0, y: 0, rotate: 0 } },
    right: { d: blob(right), origin: [16, 12], x: 1.6, y: -1.4, rotate: 9, joined: { x: 0, y: 0, rotate: 0 } },
  },
  transitions: {
    'apart>joined': {
      left: { span: 0.75, ease: 'outBack', hop: 1 },
      right: { delay: 0.05, span: 0.75, ease: 'outBack', hop: 1 },
    },
    'joined>apart': {
      left: { span: 0.7, ease: 'out' },
      right: { span: 0.7, ease: 'out' },
    },
  },
  loops: {
    apart: (t) => ({
      left: { y: Math.sin(t / 380) * 0.35 },
      right: { y: -Math.sin(t / 380) * 0.35 },
    }),
  },
}));
