/** @mc-source  Folder: closed ↔ open — the front panel tips forward into an open folder. */
import { defineMorpCon, registerMorpCon } from '../core.js';

const back = (R, end) =>
  `M 5 20 L 4 20 A 2 2 0 0 1 2 18 L 2 5 A 2 2 0 0 1 4 3 L 8 3 A 2 2 0 0 1 9.7 3.9 L 10.5 5.1 A 2 2 0 0 0 12.2 6 L ${R - 2} 6 A 2 2 0 0 1 ${R} 8 L ${R} ${end}`;
const front = (tl, tr, y, br) =>
  `M ${tl} ${y} L ${tr} ${y} L ${br} 18 A 2 2 0 0 1 ${br - 2} 20 L 4 20 A 2 2 0 0 1 2 18 Z`;

export default registerMorpCon(defineMorpCon({
  name: 'folder',
  title: 'Folder',
  category: 'documents',
  tier: 'free',
  tags: ['folder', 'directory', 'files', 'open', 'closed', 'browse', 'archive', 'project'],
  states: ['closed', 'open'],
  duration: 480,
  parts: {
    back: { d: back(22, 10), open: { d: back(20, 11) } },
    front: { d: front(2, 22, 10, 22), open: { d: front(6, 22, 11, 20) } },
  },
  timing: { front: { ease: 'outBack' } },
  transitions: { 'open>closed': { front: { ease: 'inOut' } } },
}));
