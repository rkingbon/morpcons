/** @mc-source  Book → Bird — the open book's pages lift into wings and a little bird takes flight. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, circle, ellipsePts, line, poly } from '../shapes.js';

const mirror = (pts) => pts.map(([x, y, k]) => (k == null ? [24 - x, y] : [24 - x, y, k]));
// Left page of an open book, 10 points from the spine top, counter-clockwise.
const page = [[12, 7.2, 0], [7.8, 5.4], [3.4, 5.2, 0.2], [3.4, 8.4, 0], [3.4, 11.3, 0], [3.4, 14.4, 0], [3.4, 17.4, 0.2], [7.8, 17.5], [12, 19.2, 0], [12, 13.2, 0]];
// Left wing, same 10 points: shoulder, leading edge up to the tip, scalloped feathers back down to the body.
const wing = [[10.4, 11.4, 0.3], [6.6, 7.4], [2.6, 4.4, 0], [3.2, 8.4, 0.6], [4.8, 9.6, 0.25], [5.4, 12.2, 0.6], [7.4, 13.4, 0.6], [9, 14.6, 0.6], [10.6, 15.4, 0.3], [10.6, 13.4, 0]];
const flap = (t) => 7 * Math.sin(t / 160);

export default registerMorpCon(defineMorpCon({
  name: 'book-bird',
  title: 'Book to Bird',
  category: 'lifestyle',
  tier: 'paid',
  tags: ['book', 'bird', 'reading', 'story', 'imagination', 'freedom', 'learn', 'library', 'fly'],
  states: ['book', 'bird'],
  duration: 720,
  parts: {
    pageL: { d: blob(page), origin: [11, 12], bird: { d: blob(wing) } },
    pageR: { d: blob(mirror(page)), origin: [13, 12], bird: { d: blob(mirror(wing)) } },
    body: { d: blob(ellipsePts(12, 13.2, 0.01, 5.8, 8)), bird: { d: blob(ellipsePts(12, 14, 2, 3.8, 8)) } },
    head: { d: circle(12, 7.8, 1.9), scale: 0, origin: [12, 9], bird: { scale: 1 } },
    tail: { d: poly([10.9, 20.2], [12, 18.2], [13.1, 20.2]), draw: 0, bird: { draw: 1 } },
    lineL1: { d: line(6, 9.6, 9.6, 10.2), bird: { draw: 0, opacity: 0 } },
    lineL2: { d: line(6, 13, 9.6, 13.6), bird: { draw: 0, opacity: 0 } },
    lineR1: { d: line(18, 9.6, 14.4, 10.2), bird: { draw: 0, opacity: 0 } },
    lineR2: { d: line(18, 13, 14.4, 13.6), bird: { draw: 0, opacity: 0 } },
  },
  transitions: {
    'book>bird': {
      lineL1: { span: 0.2 }, lineL2: { span: 0.2 }, lineR1: { span: 0.2 }, lineR2: { span: 0.2 },
      pageL: { delay: 0.12, span: 0.75, ease: 'outBack' },
      pageR: { delay: 0.12, span: 0.75, ease: 'outBack' },
      body: { delay: 0.2, span: 0.7, ease: 'out', hop: 1.5 },
      head: { delay: 0.55, span: 0.45, ease: 'outBack' },
      tail: { delay: 0.6, span: 0.35 },
    },
    'bird>book': {
      head: { span: 0.25 }, tail: { span: 0.2 },
      pageL: { delay: 0.1, span: 0.7, ease: 'inOut' },
      pageR: { delay: 0.1, span: 0.7, ease: 'inOut' },
      body: { delay: 0.1, span: 0.6 },
      lineL1: { delay: 0.7, span: 0.3 }, lineL2: { delay: 0.75, span: 0.25 },
      lineR1: { delay: 0.7, span: 0.3 }, lineR2: { delay: 0.75, span: 0.25 },
    },
  },
  loops: {
    bird: (t) => ({ pageL: { rotate: flap(t) }, pageR: { rotate: -flap(t) } }),
  },
}));
