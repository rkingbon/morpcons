/** @mc-source  Pi: idle ↔ circle — the pi legs curl and the top bar bends until they close into a circle. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, polar } from '../shapes.js';

const open = (pts) => blob(pts, { closed: false });
const on = (...angles) => angles.map((a) => polar(12, 12, 8, a));

export default registerMorpCon(defineMorpCon({
  name: 'pi',
  title: 'Pi',
  category: 'math',
  tier: 'free',
  tags: ['pi', 'constant', 'circle', 'geometry', 'greek'],
  states: ['idle', 'circle'],
  duration: 720,
  parts: {
    bar: {
      d: open([[3.5, 8], [6.5, 6.6], [12, 6.5], [17.5, 6.5], [20.5, 5.5]]),
      circle: { d: open(on(180, 225, 270, 315, 360)) },
    },
    left: {
      d: open([[9, 6.5], [8.8, 11], [8.2, 15.5], [6.8, 19.5]]),
      circle: { d: open(on(200, 163, 127, 90)) },
    },
    right: {
      d: open([[15, 6.5], [15, 11], [15.2, 16], [17.8, 19.2]]),
      circle: { d: open(on(340, 17, 53, 90)) },
    },
  },
  timing: {
    bar: { delay: 0.15, span: 0.85, ease: 'outBack' },
    left: { span: 0.85, ease: 'outBack' },
    right: { span: 0.85, ease: 'outBack' },
  },
}));
