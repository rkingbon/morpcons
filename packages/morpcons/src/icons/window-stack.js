/** @mc-source  Windows: single ↔ stacked — the window shrinks forward and a copy stays behind it, cascading into two offset windows. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, rect } from '../shapes.js';

const win = (x, y, w, h) => `${rect(x, y, w, h, 2)} ${line(x, y + 4, x + w, y + 4)}`;
const ONE = [3, 4, 18, 16];
const FRONT = [7, 8.5, 14, 11.5];
const BACK = [3, 4, 14, 11.5];

export default registerMorpCon(defineMorpCon({
  name: 'window-stack',
  title: 'Windows',
  category: 'layout',
  tier: 'paid',
  tags: ['windows', 'multiple windows', 'stack', 'cascade', 'new window', 'tabs'],
  states: ['single', 'stacked'],
  duration: 560,
  parts: {
    m: { role: 'mask', d: rect(...ONE, 2), fill: 1, maskWidth: 2.4, stacked: { d: rect(...FRONT, 2) } },
    back: { d: win(...ONE), mask: 'm', opacity: 0, stacked: { d: win(...BACK), opacity: 1 } },
    front: { d: win(...ONE), stacked: { d: win(...FRONT) } },
  },
  timing: { front: { ease: 'outBack' }, m: { ease: 'outBack' }, back: { ease: 'out' } },
}));
