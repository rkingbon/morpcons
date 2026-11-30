/** @mc-source  Climb → Summit — the range rises into one tall peak, the trail turns into its snow cap and a flag goes up on top. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, line, poly } from '../shapes.js';

// Two-peak range with the trail on the taller right peak. 5 corners.
const range = [[2.5, 20, 0], [8.5, 11, 0], [11.5, 15, 0], [15.5, 7, 0], [21.5, 20, 0]];
// One tall peak: the left peak and the valley slide onto the left slope, the right peak moves to the middle.
const peak = [[2.5, 20, 0], [7.3, 13.2, 0], [9.7, 9.8, 0], [12, 6.5, 0], [21.5, 20, 0]];

export default registerMorpCon(defineMorpCon({
  name: 'mountain-summit',
  title: 'Climb to Summit',
  category: 'travel',
  tier: 'paid',
  tags: ['mountain', 'summit', 'peak', 'climb', 'hike', 'goal', 'achievement', 'success', 'milestone'],
  states: ['climb', 'summit'],
  duration: 700,
  parts: {
    body: { d: blob(range), summit: { d: blob(peak) } },
    trail: {
      d: poly([13.6, 20], [17.4, 17.2], [14.8, 14.6], [16.6, 11.8], [15.5, 10.2]),
      summit: { d: poly([8, 12.2], [10, 13.6], [12, 12], [14, 13.6], [16, 12.2]) },
    },
    pole: { d: line(12, 6.5, 12, 2.2), draw: 0, summit: { draw: 1 } },
    banner: { d: poly([12, 2.2], [16.2, 3.4], [12, 4.6]), origin: [12, 3.4], draw: 0, summit: { draw: 1 } },
  },
  transitions: {
    'climb>summit': {
      body: { span: 0.65, ease: 'inOut' },
      trail: { delay: 0.05, span: 0.6, ease: 'inOut' },
      pole: { delay: 0.55, span: 0.25, ease: 'out' },
      banner: { delay: 0.7, span: 0.3, ease: 'out', pop: 0.25 },
    },
    'summit>climb': {
      banner: { span: 0.2 },
      pole: { delay: 0.1, span: 0.2 },
      body: { delay: 0.25, span: 0.75, ease: 'inOut' },
      trail: { delay: 0.25, span: 0.75, ease: 'inOut' },
    },
  },
  loops: {
    summit: (t) => ({ banner: { scale: 1 + Math.sin(t / 380) * 0.04 } }),
  },
}));
