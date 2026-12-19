/** @mc-source  Album: closed ↔ open — the cover swings open into a spread, and photo corners pop onto the mounted picture. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, polygon } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'album',
  title: 'Album',
  category: 'camera',
  tier: 'free',
  tags: ['album', 'photos', 'collection', 'book'],
  states: ['closed', 'open'],
  duration: 640,
  parts: {
    left: {
      d: polygon([5, 3], [5, 3], [5, 21], [5, 21]),
      opacity: 0,
      open: { d: polygon([2, 5], [12, 6.5], [12, 20], [2, 18.5]), opacity: 1 },
    },
    right: {
      d: polygon([5, 3], [19, 3], [19, 21], [5, 21]),
      open: { d: polygon([12, 6.5], [22, 5], [22, 18.5], [12, 20]) },
    },
    spine: { d: line(8, 3, 8, 21), open: { d: line(12, 6.5, 12, 20), opacity: 0 } },
    photo: {
      d: polygon([11, 8], [16, 8], [16, 13], [11, 13]),
      open: { d: polygon([14.5, 9.3], [19.5, 8.6], [19.5, 14.2], [14.5, 14.9]) },
    },
    corners: {
      d: 'M 14.5 11.3 L 14.5 9.3 L 16.5 9.02 M 19.5 12.2 L 19.5 14.2 L 17.5 14.48',
      origin: [17, 11.75],
      opacity: 0,
      scale: 1.4,
      open: { opacity: 1, scale: 1 },
    },
  },
  timing: { corners: { delay: 0.55, span: 0.45, ease: 'outBack' } },
  transitions: {
    'open>closed': { corners: { delay: 0, span: 0.35 }, left: { delay: 0.2, span: 0.8 }, right: { delay: 0.2, span: 0.8 }, photo: { delay: 0.2, span: 0.8 }, spine: { delay: 0.2, span: 0.8 } },
  },
}));
