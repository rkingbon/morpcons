/** @mc-source  Ampersand: idle ↔ joined — two words drift together onto one line and an ampersand writes itself above them. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, line } from '../shapes.js';

// One continuous stroke: from the tail at bottom right, up through the top loop, round the lower bowl.
const amp = blob(
  [[17, 16.5, 0], [11.4, 10.4], [9.8, 7.4], [11.2, 4.2], [13.8, 4.6], [14.2, 7.4], [9.2, 10.8], [7.2, 13.4], [9.6, 16.6], [13.6, 15.6], [16.4, 11.4, 0]],
  { closed: false },
);

export default registerMorpCon(defineMorpCon({
  name: 'ampersand',
  title: 'Ampersand',
  category: 'type',
  tier: 'paid',
  tags: ['ampersand', 'and', 'join', 'with', 'symbol', 'combine'],
  states: ['idle', 'joined'],
  duration: 640,
  parts: {
    left: { d: line(3, 12, 9, 12), joined: { d: line(4, 20.5, 10.5, 20.5) } },
    right: { d: line(15, 12, 21, 12), joined: { d: line(13.5, 20.5, 20, 20.5) } },
    amp: { d: amp, draw: 0, joined: { draw: 1 } },
  },
  timing: {
    left: { span: 0.55 },
    right: { span: 0.55 },
    amp: { delay: 0.35, span: 0.65, ease: 'inOut' },
  },
  transitions: {
    'joined>idle': { amp: { span: 0.45, ease: 'in' }, left: { delay: 0.35, span: 0.65 }, right: { delay: 0.35, span: 0.65 } },
  },
}));
