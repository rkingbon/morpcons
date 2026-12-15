/** @mc-source  Walking Frame: idle ↔ stepping — the frame lifts its back leg, rolls forward on the front wheel and sets down. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, poly } from '../shapes.js';

// Side view: back leg on the left, handle bar on top, front leg down to a wheel.
const W = [17.5, 19]; // front wheel hub
const tilt = { rotate: -9, x: 0.6 };

export default registerMorpCon(defineMorpCon({
  name: 'walker-frame',
  title: 'Walking Frame',
  category: 'inclusive',
  tier: 'paid',
  tags: ['walker', 'walking frame', 'elderly', 'mobility', 'zimmer', 'aid'],
  states: ['idle', 'stepping'],
  duration: 560,
  parts: {
    frame: { d: poly([5, 21], [6.5, 5.5], [17, 5.5], [17.5, 16.8]), origin: W, stepping: tilt },
    grip: { d: line(3.5, 5.5, 6.5, 5.5), origin: W, stepping: tilt },
    brace: { d: line(5.8, 13, 17.2, 13), origin: W, stepping: tilt },
    wheel: { d: circle(W[0], W[1], 2), origin: W, stepping: { x: 0.6 } },
  },
  transitions: {
    'idle>stepping': {
      frame: { ease: 'outBack' }, grip: { ease: 'outBack' }, brace: { ease: 'outBack' },
    },
    'stepping>idle': {
      frame: { ease: 'out', hop: 0.6 }, grip: { ease: 'out', hop: 0.6 }, brace: { ease: 'out', hop: 0.6 },
    },
  },
}));
