/** @mc-source  Basemap: map → satellite → terrain — inside the tile the street grid melts into a river and fields, then into contour lines. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, rect } from '../shapes.js';

const open = (pts) => blob(pts, { closed: false });

export default registerMorpCon(defineMorpCon({
  name: 'basemap',
  title: 'Basemap',
  category: 'maps',
  tier: 'paid',
  tags: ['basemap', 'satellite', 'terrain', 'view', 'layer'],
  states: ['map', 'satellite', 'terrain'],
  duration: 560,
  parts: {
    frame: { d: rect(3, 3, 18, 18, 2.5) },
    // a: main street → river → outer contour
    a: {
      d: open([[3, 10], [9, 10], [15, 10], [21, 10], [21, 10]]),
      satellite: { d: open([[3, 15], [8, 12.5], [13, 15.5], [18, 12.5], [21, 13.5]]) },
      terrain: { d: open([[3, 17], [7, 9.5], [12, 6.5], [17, 9.5], [21, 17]]) },
    },
    // b: cross street → field patch → inner contour
    b: {
      d: open([[14, 3], [14, 7.5], [14, 12], [14, 16.5], [14, 21]]),
      satellite: { d: open([[13, 6.5], [17.5, 6.5], [17.5, 9], [13, 9], [13, 6.5]]), fill: 1 },
      terrain: { d: open([[7, 17], [9.5, 13], [12, 11], [14.5, 13], [17, 17]]) },
    },
    // c: side street → second field → valley floor
    c: {
      d: open([[8, 10], [8, 13], [8, 16], [8, 18.5], [8, 21]]),
      satellite: { d: open([[6.5, 5.5], [10, 5.5], [10, 9], [6.5, 9], [6.5, 5.5]]), fill: 1 },
      terrain: { d: open([[10.5, 17], [11.2, 16.4], [12, 16.2], [12.8, 16.4], [13.5, 17]]), opacity: 0 },
    },
  },
  transitions: {
    'map>satellite': { b: { delay: 0.1, span: 0.9 }, c: { delay: 0.2, span: 0.8 } },
    'satellite>terrain': { a: { ease: 'outBack' }, b: { delay: 0.1, span: 0.9 }, c: { delay: 0.2, span: 0.8 } },
    'terrain>map': { c: { span: 0.8 }, b: { delay: 0.1, span: 0.9 } },
  },
}));
