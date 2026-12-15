/** @mc-source  Rock Paper Scissors: rock → paper → scissors — the lumpy pebble flattens into a sheet of paper, then the sheet folds away into a pair of open scissors. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, circle, ellipsePts, line, poly } from '../shapes.js';

const K = 0.5; // every point the same softness, so rock ↔ paper ↔ loop morph cleanly
const soft = (pts) => blob(pts.map(([x, y]) => [x, y, K]));
const rock = soft([[7, 6.5], [11, 4.5], [15.5, 5.5], [19, 8.5], [20.5, 12.5], [19.5, 16.5], [16.5, 19.5], [12, 20], [7.5, 19.5], [4.5, 16.5], [3.5, 12], [4.5, 8.5]]);
const paper = soft([[5, 3], [10, 3], [15, 3], [19, 7], [19, 12], [19, 16], [19, 21], [12, 21], [5, 21], [5, 16], [5, 11.5], [5, 7]]);
const loop = soft(ellipsePts(7, 17.5, 3, 3, 12, -60));
const show = (s) => ({ opacity: 0, [s]: { opacity: 1 } });

export default registerMorpCon(defineMorpCon({
  name: 'rock-paper-scissors',
  title: 'Rock Paper Scissors',
  category: 'games',
  tier: 'paid',
  tags: ['rock', 'paper', 'scissors', 'hand', 'game'],
  states: ['rock', 'paper', 'scissors'],
  duration: 600,
  parts: {
    shape: { d: rock, paper: { d: paper }, scissors: { d: loop } },
    crack: { d: poly([15, 5.5], [15, 5.5], [15, 5.5]), opacity: 0, paper: { d: poly([15, 3], [15, 7], [19, 7]), opacity: 1 }, scissors: { d: poly([15, 3], [15, 7], [19, 7]), opacity: 0 } },
    loopB: { d: circle(17, 17.5, 3), origin: [17, 17.5], scale: 0, ...show('scissors'), scissors: { opacity: 1, scale: 1 } },
    bladeA: { d: line(9, 15, 19, 3.5), draw: 0, scissors: { draw: 1 } },
    bladeB: { d: line(15, 15, 5, 3.5), draw: 0, scissors: { draw: 1 } },
  },
  transitions: {
    'rock>paper': { shape: { span: 0.7, ease: 'outBack' }, crack: { span: 0.7, ease: 'inOut' } },
    'paper>scissors': {
      crack: { span: 0.3 }, shape: { span: 0.6, ease: 'inOut' },
      loopB: { delay: 0.35, span: 0.45, ease: 'outBack' },
      bladeA: { delay: 0.45, span: 0.55, ease: 'out' }, bladeB: { delay: 0.5, span: 0.5, ease: 'out' },
    },
    'scissors>rock': {
      bladeA: { span: 0.35 }, bladeB: { span: 0.35 }, loopB: { span: 0.35 },
      shape: { delay: 0.2, span: 0.8, ease: 'outBack' }, crack: { delay: 0.4, span: 0.6 },
    },
  },
}));
