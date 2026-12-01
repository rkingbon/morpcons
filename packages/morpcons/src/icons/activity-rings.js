/** @mc-source  Activity Rings: empty ↔ closed — three concentric rings fill clockwise and close one after another. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc } from '../shapes.js';

const R = [9.5, 6, 2.5];
const START = [0.45, 0.6, 0.3];
const parts = {};
const fwd = {};
const back = {};
R.forEach((r, i) => {
  parts[`track${i}`] = { d: arc(12, 12, r, -90, 270), opacity: 0.25, closed: { opacity: 0 } };
  parts[`ring${i}`] = { d: arc(12, 12, r, -90, 270), draw: START[i], closed: { draw: 1 } };
  fwd[`ring${i}`] = { delay: i * 0.22, span: 0.56, ease: 'inOut', pop: 0.06 };
  fwd[`track${i}`] = { delay: i * 0.22 + 0.4, span: 0.16 };
  back[`ring${i}`] = { delay: (2 - i) * 0.15, span: 0.7 };
  back[`track${i}`] = { delay: (2 - i) * 0.15, span: 0.3 };
});

export default registerMorpCon(defineMorpCon({
  name: 'activity-rings',
  title: 'Activity Rings',
  category: 'fitness',
  tier: 'free',
  tags: ['activity', 'rings', 'goals', 'move', 'progress'],
  states: ['empty', 'closed'],
  duration: 650,
  parts,
  transitions: { 'empty>closed': fwd, 'closed>empty': back },
}));
