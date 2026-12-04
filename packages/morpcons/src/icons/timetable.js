/** @mc-source  Class Timetable: empty ↔ filled — subject bars write into the weekly grid cell by cell. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, rect } from '../shapes.js';

const BARS = [
  [6.5, 12.5, 9.5],
  [14.5, 12.5, 17.5],
  [6.5, 17, 8.5],
  [14.5, 17, 16.5],
];

const bars = {};
const barsIn = {};
const barsOut = {};
BARS.forEach(([x0, y, x1], i) => {
  bars[`s${i}`] = { d: line(x0, y, x1, y), draw: 0, filled: { draw: 1 } };
  barsIn[`s${i}`] = { delay: 0.1 + i * 0.2, span: 0.3, ease: 'out' };
  barsOut[`s${i}`] = { delay: (3 - i) * 0.12, span: 0.4 };
});

export default registerMorpCon(defineMorpCon({
  name: 'timetable',
  title: 'Class Timetable',
  category: 'learning',
  tier: 'paid',
  tags: ['timetable', 'class schedule', 'periods', 'school week', 'planner'],
  states: ['empty', 'filled'],
  duration: 640,
  parts: {
    frame: { d: rect(3, 3, 18, 18, 2.5) },
    header: { d: line(3, 8, 21, 8) },
    divider: { d: line(12, 8, 12, 21) },
    ...bars,
  },
  transitions: {
    'empty>filled': barsIn,
    'filled>empty': barsOut,
  },
}));
