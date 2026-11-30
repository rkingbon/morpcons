/** @mc-source  Attach: idle → attached — the paperclip slides down onto the page and snaps tight. */
import { defineMorpCon, registerMorpCon } from '../core.js';

// Upright paperclip around x = 12, tilted 45° with `rotate`.
// top = where the inner leg starts, low = bottom of the inner loop.
const clip = (top, low) =>
  `M 13.5 ${top} L 13.5 ${low} A 1.5 1.5 0 0 1 10.5 ${low} L 10.5 6 ` +
  'A 3 3 0 0 1 16.5 6 L 16.5 16.5 A 4.5 4.5 0 0 1 7.5 16.5 L 7.5 9.5';

export default registerMorpCon(defineMorpCon({
  name: 'attach',
  title: 'Attach',
  category: 'documents',
  tier: 'paid',
  tags: ['attach', 'attachment', 'paperclip', 'clip', 'file', 'upload', 'attached', 'add file'],
  states: ['idle', 'attached'],
  duration: 480,
  parts: {
    clip: {
      d: clip(9.5, 15.5),
      origin: [12, 12],
      rotate: 45,
      attached: { d: clip(8, 14.5), x: -0.7, y: 0.7 },
    },
  },
  transitions: {
    'idle>attached': { clip: { ease: 'outBack', pop: 0.12 } },
  },
}));
