/** @mc-source  Move File: idle ↔ moved — the arrow on the page corner shoots off and a folder pops into its place. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly, rect } from '../shapes.js';

const PAGE = 'M 14 3 L 7 3 A 2 2 0 0 0 5 5 L 5 19 A 2 2 0 0 0 7 21 L 17 21 A 2 2 0 0 0 19 19 L 19 8 Z';
const FOLD = 'M 14 3 L 14 6.5 A 1.5 1.5 0 0 0 15.5 8 L 19 8';
const FOLDER = 'M 13 21 L 13 15.5 A 1 1 0 0 1 14 14.5 L 15.8 14.5 L 17 16 L 21 16 A 1 1 0 0 1 22 17 L 22 21 Z';

export default registerMorpCon(defineMorpCon({
  name: 'file-move',
  title: 'Move File',
  category: 'documents',
  tier: 'paid',
  tags: ['move', 'relocate', 'transfer file', 'organize', 'drag to folder'],
  states: ['idle', 'moved'],
  duration: 620,
  parts: {
    m: { role: 'mask', d: rect(11.5, 13, 12, 10), fill: 1, maskWidth: 0 },
    page: { d: PAGE, mask: 'm' },
    fold: { d: FOLD },
    shaft: { d: line(12, 18, 20.5, 18), moved: { x: 3, opacity: 0, draw: 0.4 } },
    head: { d: poly([17.5, 15], [20.5, 18], [17.5, 21]), moved: { x: 3, opacity: 0 } },
    folder: { d: FOLDER, origin: [17.5, 18], opacity: 0, scale: 0.3, moved: { opacity: 1, scale: 1 } },
  },
  timing: {
    shaft: { span: 0.5, ease: 'in' },
    head: { span: 0.5, ease: 'in' },
    folder: { delay: 0.4, span: 0.6, ease: 'outBack' },
  },
  transitions: {
    'moved>idle': {
      folder: { delay: 0, span: 0.4, ease: 'in' },
      shaft: { delay: 0.35, span: 0.65, ease: 'out' },
      head: { delay: 0.35, span: 0.65, ease: 'out' },
    },
  },
}));
