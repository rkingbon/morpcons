/** @mc-source  Maze: unsolved → solved — a path threads through the corridors from the entrance to the exit, ending in a dot. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, poly } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'maze',
  title: 'Maze',
  category: 'games',
  tier: 'paid',
  tags: ['maze', 'labyrinth', 'puzzle', 'path'],
  states: ['unsolved', 'solved'],
  duration: 900,
  parts: {
    outer: { d: poly([9, 3], [21, 3], [21, 21]) },
    outer2: { d: poly([15, 21], [3, 21], [3, 3]) },
    wallA: { d: line(9, 3, 9, 9) },
    wallB: { d: line(15, 3, 15, 15) },
    wallC: { d: line(3, 15, 8.5, 15) },
    wallD: { d: line(15, 9, 21, 9) },
    path: { d: poly([6, 3], [6, 12], [12, 12], [12, 18], [18, 18], [18, 21]), draw: 0, opacity: 0.55, solved: { draw: 1, opacity: 1 } },
    end: { d: circle(18, 18, 1.4), fill: 1, origin: [18, 18], scale: 0, solved: { scale: 1 } },
  },
  transitions: {
    'unsolved>solved': { path: { span: 0.8, ease: 'inOut' }, end: { delay: 0.75, span: 0.25, ease: 'outBack' } },
    'solved>unsolved': { end: { span: 0.2 }, path: { delay: 0.1, span: 0.6, ease: 'in' } },
  },
}));
