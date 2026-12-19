/** @mc-source  Folder Tree: collapsed ↔ expanded — the branch drops from the top folder and the child folder splits into two. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line } from '../shapes.js';

const fold = (x, y) =>
  `M ${x + 1} ${y} L ${x + 2.8} ${y} L ${x + 3.8} ${y + 1.2} L ${x + 7} ${y + 1.2} A 1 1 0 0 1 ${x + 8} ${y + 2.2} L ${x + 8} ${y + 4} A 1 1 0 0 1 ${x + 7} ${y + 5} L ${x + 1} ${y + 5} A 1 1 0 0 1 ${x} ${y + 4} L ${x} ${y + 1} A 1 1 0 0 1 ${x + 1} ${y} Z`;
const trunk = (y) => `M 6 7 L 6 ${y} L 13 ${y}`;

export default registerMorpCon(defineMorpCon({
  name: 'folder-tree',
  title: 'Folder Tree',
  category: 'documents',
  tier: 'paid',
  tags: ['folder tree', 'directory', 'hierarchy', 'explorer', 'nested'],
  states: ['collapsed', 'expanded'],
  duration: 600,
  parts: {
    top: { d: fold(2, 2) },
    trunk: { d: trunk(15), expanded: { d: trunk(19) } },
    branch: { d: line(6, 11, 13, 11), draw: 0, expanded: { draw: 1 } },
    childA: { d: fold(13, 12.5), expanded: { d: fold(13, 8.5) } },
    childB: { d: fold(13, 12.5), expanded: { d: fold(13, 16.5) } },
  },
  timing: { childA: { ease: 'outBack' }, childB: { ease: 'outBack' } },
  transitions: { 'collapsed>expanded': { branch: { delay: 0.3, span: 0.7, ease: 'out' } } },
}));
