/** @mc-source  Gesture: idle ↔ recognized — the fingertip lifts away from its zigzag path, which straightens into a check. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, poly } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'gesture',
  title: 'Gesture',
  category: 'cursors',
  tier: 'paid',
  tags: ['gesture', 'draw', 'shortcut', 'touch', 'recognize', 'path'],
  states: ['idle', 'recognized'],
  duration: 600,
  parts: {
    path: {
      d: poly([3, 17], [7, 11], [11, 17], [15, 11]),
      recognized: { d: poly([4, 12.5], [6.75, 15.25], [9.5, 18], [20, 7]) },
    },
    finger: { d: circle(17.5, 8.5, 2.6), origin: [17.5, 8.5], recognized: { opacity: 0, scale: 0.4, x: 2, y: -3 } },
  },
  timing: {
    finger: { span: 0.45, ease: 'out' },
    path: { delay: 0.25, span: 0.75, ease: 'outBack' },
  },
}));
