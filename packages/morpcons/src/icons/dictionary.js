/** @mc-source  Dictionary: closed ↔ searching — the book with an “A” label opens, the letter unfolds into lines of text and a magnifier slides over the right page. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, circle, line, poly } from '../shapes.js';

// Same six-point outlines as the Book icon: spine-top, top-middle, outer-top, outer-bottom, bottom-middle, spine-bottom.
const sh = (pts) => blob(pts.map(([x, y], i) => [x, y, i === 1 || i === 4 ? 1 : 0.25]));
const closed = [[5, 3], [12, 3], [19, 3], [19, 21], [12, 21], [5, 21]];
const leftPage = [[12, 6.5], [7.5, 3.5], [2, 3.5], [2, 18], [7.5, 18], [12, 20.5]];
const rightPage = [[12, 6.5], [16.5, 3.5], [22, 3.5], [22, 18], [16.5, 18], [12, 20.5]];

const M = [16.5, 10.5];
const lens = { origin: M, x: 4, opacity: 0, searching: { x: 0, opacity: 1 } };

export default registerMorpCon(defineMorpCon({
  name: 'dictionary',
  title: 'Dictionary',
  category: 'learning',
  tier: 'paid',
  tags: ['dictionary', 'definition', 'glossary', 'lookup', 'words'],
  states: ['closed', 'searching'],
  duration: 600,
  parts: {
    pages: { d: sh(closed), searching: { d: sh(rightPage) } },
    cover: { d: sh(closed), searching: { d: sh(leftPage) } },
    spine: { d: line(8.5, 3, 8.5, 21), searching: { d: line(12, 6.5, 12, 20.5), draw: 0, opacity: 0 } },
    letter: {
      d: poly([11, 15.5], [13.75, 8.5], [16.5, 15.5]),
      searching: { d: poly([4.5, 8.5], [7, 8.5], [9.5, 8.5]) },
    },
    bar: { d: line(12, 13, 15.5, 13), searching: { d: line(4.5, 12.5, 8, 12.5) } },
    lens: { d: circle(M[0], M[1], 2.8), ...lens },
    handle: { d: line(18.6, 12.6, 20, 14), ...lens },
  },
  transitions: {
    'closed>searching': {
      spine: { span: 0.35 },
      cover: { span: 0.8, ease: 'inOut' },
      letter: { span: 0.8, ease: 'inOut' },
      bar: { span: 0.8, ease: 'inOut' },
      pages: { delay: 0.1, span: 0.7, ease: 'outBack' },
      lens: { delay: 0.55, span: 0.45, ease: 'out' },
      handle: { delay: 0.55, span: 0.45, ease: 'out' },
    },
    'searching>closed': {
      lens: { span: 0.35, ease: 'in' },
      handle: { span: 0.35, ease: 'in' },
      pages: { delay: 0.2, span: 0.7, ease: 'inOut' },
      cover: { delay: 0.25, span: 0.75, ease: 'inOut' },
      letter: { delay: 0.25, span: 0.75, ease: 'inOut' },
      bar: { delay: 0.25, span: 0.75, ease: 'inOut' },
      spine: { delay: 0.7, span: 0.3 },
    },
  },
}));
