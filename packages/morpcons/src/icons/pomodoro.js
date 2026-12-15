/** @mc-source  Pomodoro: focus ↔ break — the tomato timer's dial winds around to a short break and the leaf on top flips over. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, ellipsePts, line, poly } from '../shapes.js';

const D = [12, 14.5];
const leaf = (s) => blob([[12, 5, 0], [12 + 2.5 * s, 2.8, 1], [12 + 5 * s, 3.6, 0], [12 + 2.6 * s, 5.6, 1]]);

export default registerMorpCon(defineMorpCon({
  name: 'pomodoro',
  title: 'Pomodoro',
  category: 'time',
  tier: 'paid',
  tags: ['pomodoro', 'focus', 'productivity', 'work timer', 'break'],
  states: ['focus', 'break'],
  duration: 720,
  parts: {
    body: { d: blob(ellipsePts(12, 14.25, 9, 7.25, 12)) },
    calyx: { d: poly([9, 8], [12, 7], [15, 8]) },
    stem: { d: line(12, 7, 12, 4) },
    leaf: { d: leaf(1), 'break': { d: leaf(-1) } },
    tick: { d: line(12, 9.6, 12, 10.2) },
    hand: { d: line(12, 14.5, 12, 12), origin: D, rotate: 150, 'break': { rotate: 390 } },
  },
  timing: {
    hand: { span: 0.8, ease: 'outBack' },
    leaf: { delay: 0.3, span: 0.7, ease: 'outBack' },
  },
}));
