/** @mc-source  Hedge: overgrown ↔ trimmed — the wild bumpy top snaps into a neat flat line and clippings fall away. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, line } from '../shapes.js';

// Hedge body: same 11 points in both states. Overgrown = bumpy, sprouting top; trimmed = flat top, square shoulders.
const body = (tops, shoulder) => blob([
  [3.5, 18, 0], [3.5, 12, 0.5], [3.5 + shoulder, tops[0], 0.5],
  [6.5, tops[1]], [9, tops[2]], [12, tops[3]], [15, tops[4]], [17.5, tops[5]],
  [20.5 - shoulder, tops[6], 0.5], [20.5, 12, 0.5], [20.5, 18, 0],
]);
const wild = body([6.6, 4.6, 6.4, 4, 6.4, 4.6, 6.6], 0.8);
const neat = body([8, 8, 8, 8, 8, 8, 8], 0.3);

// Clippings fly off the top while trimming (invisible at both ends).
const clips = [
  [line(6, 3.5, 7.2, 2.8), line(2, 10, 3.2, 9.5)],
  [line(17, 2.8, 18.2, 3.5), line(20.8, 9.5, 22, 10)],
];

export default registerMorpCon(defineMorpCon({
  name: 'hedge',
  title: 'Hedge',
  category: 'outdoors',
  tier: 'paid',
  tags: ['hedge', 'trim', 'garden', 'yard', 'landscaping'],
  states: ['overgrown', 'trimmed'],
  duration: 560,
  parts: {
    body: { d: wild, trimmed: { d: neat } },
    t1: { d: line(8, 18, 8, 21) },
    t2: { d: line(16, 18, 16, 21) },
    ...Object.fromEntries(clips.map(([a, b], i) => [`c${i}`, { d: a, opacity: 0, trimmed: { d: b, opacity: 0 } }])),
  },
  transitions: {
    'overgrown>trimmed': {
      body: { span: 0.5, ease: 'out' },
      ...Object.fromEntries(clips.map((_, i) => [`c${i}`, { delay: 0.1 + i * 0.06, span: 0.75, flash: 1, ease: 'in' }])),
    },
    'trimmed>overgrown': {
      body: { span: 0.9, ease: 'spring' },
    },
  },
}));
