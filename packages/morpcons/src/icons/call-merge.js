/** @mc-source  Merge Calls: two ↔ merged — the two call arrows beside the handset bend in and join into one, and the handset bumps. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { poly } from '../shapes.js';

const handset =
  'M 22 16.92 L 22 19.92 A 2 2 0 0 1 19.82 21.92 A 19.79 19.79 0 0 1 11.19 18.85 A 19.5 19.5 0 0 1 5.19 12.85 A 19.79 19.79 0 0 1 2.12 4.18 A 2 2 0 0 1 4.11 2 L 7.11 2 A 2 2 0 0 1 9.11 3.72 A 12.84 12.84 0 0 0 9.81 6.53 A 2 2 0 0 1 9.36 8.64 L 8.09 9.91 A 16 16 0 0 0 14.09 15.91 L 15.36 14.64 A 2 2 0 0 1 17.47 14.19 A 12.84 12.84 0 0 0 20.28 14.89 A 2 2 0 0 1 22 16.92 Z';

export default registerMorpCon(defineMorpCon({
  name: 'call-merge',
  title: 'Merge Calls',
  category: 'messaging',
  tier: 'paid',
  tags: ['merge calls', 'join calls', 'conference', 'three way', 'combine', 'phone'],
  states: ['two', 'merged'],
  duration: 560,
  parts: {
    handset: { d: handset },
    left: { d: poly([14.5, 12], [14.5, 10], [14.5, 7], [14.5, 2.5]), merged: { d: poly([14.5, 12], [14.5, 11.5], [17.5, 8.5], [17.5, 2.5]) } },
    right: { d: poly([20.5, 12], [20.5, 10], [20.5, 7], [20.5, 2.5]), merged: { d: poly([20.5, 12], [20.5, 11.5], [17.5, 8.5], [17.5, 2.5]) } },
    headL: { d: poly([13, 4], [14.5, 2.5], [16, 4]), merged: { d: poly([15, 5], [17.5, 2.5], [20, 5]) } },
    headR: { d: poly([19, 4], [20.5, 2.5], [22, 4]), merged: { d: poly([15, 5], [17.5, 2.5], [20, 5]) } },
  },
  transitions: {
    'two>merged': {
      left: { span: 0.7, ease: 'outBack' }, right: { span: 0.7, ease: 'outBack' },
      headL: { span: 0.7, ease: 'outBack' }, headR: { span: 0.7, ease: 'outBack' },
      handset: { delay: 0.5, span: 0.5, pop: 0.05 },
    },
  },
}));
