/** @mc-source  Waiting → Done: the hourglass flips and rounds into a circle while its sand pile becomes a check. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { align, blob, ellipsePts, line, poly } from '../shapes.js';

// Hourglass glass: two bulbs meeting at a narrow waist. 10 points, clockwise from top-left.
const glass = [
  [7, 3.5, 0], [17, 3.5, 0], [16.6, 7.4], [12.9, 12], [16.6, 16.6], [17, 20.5, 0],
  [7, 20.5, 0], [7.4, 16.6], [11.1, 12], [7.4, 7.4],
];
const ring = align(ellipsePts(12, 12, 9, 9, 10, -63), glass);

export default registerMorpCon(defineMorpCon({
  name: 'hourglass-check',
  title: 'Hourglass to Check',
  category: 'work',
  tier: 'paid',
  tags: ['hourglass', 'check', 'done', 'waiting', 'loading', 'pending', 'complete', 'time', 'success'],
  states: ['waiting', 'done'],
  duration: 680,
  parts: {
    glass: { d: blob(glass), done: { d: blob(ring) } },
    top: { d: line(5, 3.5, 19, 3.5), origin: [12, 3.5], done: { scale: 0, opacity: 0 } },
    bottom: { d: line(5, 20.5, 19, 20.5), origin: [12, 20.5], done: { scale: 0, opacity: 0 } },
    sand: { d: poly([9, 18.6], [12, 16.2], [15, 18.6]), done: { d: poly([7.8, 12.4], [10.8, 15.4], [16.4, 9.6]) } },
  },
  transitions: {
    'waiting>done': {
      top: { span: 0.3 },
      bottom: { span: 0.3 },
      glass: { delay: 0.1, span: 0.7, ease: 'inOut' },
      sand: { delay: 0.5, span: 0.5, ease: 'outBack', hop: 1.5 },
    },
    'done>waiting': {
      sand: { span: 0.4 },
      glass: { delay: 0.1, span: 0.7, ease: 'inOut' },
      top: { delay: 0.6, span: 0.4, ease: 'out' },
      bottom: { delay: 0.6, span: 0.4, ease: 'out' },
    },
  },
}));
