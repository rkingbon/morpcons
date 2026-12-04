/** @mc-source  Classroom: empty ↔ in-session — small heads pop up behind the desks one by one and a line writes on the board. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, rect } from '../shapes.js';

const SEATS = [5.5, 12, 18.5];

const seats = {};
const heads = {};
const headsIn = {};
const headsOut = {};
SEATS.forEach((x, i) => {
  seats[`desk${i}`] = { d: line(x - 2.5, 20.5, x + 2.5, 20.5) };
  heads[`head${i}`] = { d: circle(x, 16, 1.6), origin: [x, 18], scale: 0, opacity: 0, 'in-session': { scale: 1, opacity: 1 } };
  headsIn[`head${i}`] = { delay: 0.15 + i * 0.22, span: 0.4, ease: 'outBack' };
  headsOut[`head${i}`] = { delay: (2 - i) * 0.15, span: 0.4, ease: 'in' };
});

export default registerMorpCon(defineMorpCon({
  name: 'classroom',
  title: 'Classroom',
  category: 'learning',
  tier: 'paid',
  tags: ['classroom', 'class', 'school', 'lesson', 'room'],
  states: ['empty', 'in-session'],
  duration: 640,
  parts: {
    board: { d: rect(3, 2.5, 18, 8.5, 1.5) },
    chalk: { d: line(7, 6.75, 17, 6.75), draw: 0, 'in-session': { draw: 1 } },
    ...seats,
    ...heads,
  },
  transitions: {
    'empty>in-session': { ...headsIn, chalk: { delay: 0.4, span: 0.6, ease: 'out' } },
    'in-session>empty': { chalk: { span: 0.4 }, ...headsOut },
  },
}));
