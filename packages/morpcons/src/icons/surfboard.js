/** @mc-source  Surfboard: idle ↔ riding — the flat waterline curls up into a breaking wave and the board tilts onto its face. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, line } from '../shapes.js';

const board = blob([[4.5, 12.5], [8.5, 10.7], [14.5, 10.7], [19.5, 12, 0], [14.5, 14.2], [8.5, 14.3]]);
const ride = { rotate: -30, x: -3.5, y: -1 };
const b = { origin: [12, 12.5] };

export default registerMorpCon(defineMorpCon({
  name: 'surfboard',
  title: 'Surfboard',
  category: 'trips',
  tier: 'paid',
  tags: ['surf', 'surfboard', 'wave', 'beach'],
  states: ['idle', 'riding'],
  duration: 650,
  parts: {
    board: { d: board, ...b, riding: ride },
    fin: { d: line(7.5, 14.2, 6.8, 16.2), ...b, riding: ride },
    // One open curve: flat sea at rest, a curling wave when riding.
    water: {
      d: blob([[2.5, 19.5], [6, 19.5], [9.5, 19.5], [13, 19.5], [16, 19.5], [19, 19.5], [21.5, 19.5]], { closed: false }),
      riding: { d: blob([[2.5, 20.5], [10, 20], [15, 17.5], [18.5, 13], [20.5, 8.5], [19, 5], [16.5, 6]], { closed: false }) },
    },
  },
  transitions: {
    'idle>riding': { water: { span: 0.8, ease: 'out' }, board: { delay: 0.2, span: 0.8, ease: 'outBack' }, fin: { delay: 0.2, span: 0.8, ease: 'outBack' } },
    'riding>idle': { board: { span: 0.7 }, fin: { span: 0.7 }, water: { delay: 0.2, span: 0.8 } },
  },
}));
