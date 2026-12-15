/** @mc-source  Merge: split ↔ merged — two parallel arrows bend toward each other and join into one arrow pointing right. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { poly } from '../shapes.js';

// each branch: a curve into a straight run; same structure in both states
const branch = (y0, c1, c2, yEnd) => `M 4 ${y0} C 9 ${c1} 10 ${c2} 14 ${yEnd} L 20 ${yEnd}`;

export default registerMorpCon(defineMorpCon({
  name: 'merge',
  title: 'Merge',
  category: 'pointers',
  tier: 'free',
  tags: ['merge', 'combine', 'join', 'converge', 'unite', 'funnel'],
  states: ['split', 'merged'],
  duration: 560,
  parts: {
    upper: { d: branch(6, 6, 6, 6), merged: { d: branch(4, 4, 12, 12) } },
    lower: { d: branch(18, 18, 18, 18), merged: { d: branch(20, 20, 12, 12) } },
    headU: { d: poly([16.5, 2.5], [20, 6], [16.5, 9.5]), merged: { d: poly([16, 8], [20, 12], [16, 16]) } },
    headL: { d: poly([16.5, 14.5], [20, 18], [16.5, 21.5]), merged: { d: poly([16, 8], [20, 12], [16, 16]) } },
  },
  timing: {
    upper: { ease: 'inOut' }, lower: { ease: 'inOut' },
    headU: { ease: 'inOut' }, headL: { ease: 'inOut' },
  },
}));
