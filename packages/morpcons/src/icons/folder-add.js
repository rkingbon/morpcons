/** @mc-source  New Folder: idle → added — the tab lifts and the plus badge on the folder swings into a check. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle } from '../shapes.js';

const back = (t) =>
  `M 5 20 L 4 20 A 2 2 0 0 1 2 18 L 2 ${t + 2} A 2 2 0 0 1 4 ${t} L 8 ${t} A 2 2 0 0 1 9.7 ${t + 0.9} L 10.5 5.1 A 2 2 0 0 0 12.2 6 L 20 6 A 2 2 0 0 1 22 8 L 22 10`;
const FRONT = 'M 2 10 L 22 10 L 22 18 A 2 2 0 0 1 20 20 L 4 20 A 2 2 0 0 1 2 18 Z';
const PLUS = 'M 18 14.5 L 18 20.5 M 15 17.5 L 21 17.5';
const CHECK = 'M 14.8 17.6 L 17 19.8 M 17 19.8 L 21.4 15.4';

export default registerMorpCon(defineMorpCon({
  name: 'folder-add',
  title: 'New Folder',
  category: 'documents',
  tier: 'free',
  tags: ['new folder', 'create folder', 'add', 'directory', 'organize'],
  states: ['idle', 'added'],
  revert: { added: 1600 },
  duration: 520,
  parts: {
    m: { role: 'mask', d: circle(18, 17.5, 3.4), fill: 1, maskWidth: 2.4 },
    back: { d: back(3), mask: 'm', added: { d: back(1.8) } },
    front: { d: FRONT, mask: 'm' },
    mark: { d: PLUS, origin: [18, 17.5], added: { d: CHECK } },
  },
  timing: { back: { ease: 'outBack' }, mark: { ease: 'outBack' } },
  transitions: { 'idle>added': { mark: { pop: 0.2 } } },
}));
