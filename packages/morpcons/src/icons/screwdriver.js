/** @mc-source  Screwdriver: idle ↔ turning — a curved spin marks flick on either side of the grip and the screwdriver drives the screw down flush with the board. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line } from '../shapes.js';

const DOWN = 2.5; // how far the screw sinks
// grip that narrows into the ferrule
const handle = 'M 9 4.5 C 9 3.67 9.67 3 10.5 3 L 13.5 3 C 14.33 3 15 3.67 15 4.5 L 15 9 L 13.5 11 L 10.5 11 L 9 9 Z';
const sink = { y: DOWN };

export default registerMorpCon(defineMorpCon({
  name: 'screwdriver',
  title: 'Screwdriver',
  category: 'workshop',
  tier: 'free',
  tags: ['screwdriver', 'screw', 'fix', 'tool'],
  states: ['idle', 'turning'],
  duration: 560,
  parts: {
    handle: { d: handle, turning: sink },
    shaft: { d: line(12, 11, 12, 16), turning: sink },
    // front half of an ellipse around the shaft, with an arrowhead: "twist"
    // curved spin marks either side of the grip
    spinL: { d: 'M 6 5 C 5 7 5 9 6 11', draw: 0, turning: { ...sink, draw: 1 } },
    spinR: { d: 'M 18 11 C 19 9 19 7 18 5', draw: 0, turning: { ...sink, draw: 1 } },
    screw: { d: line(9.5, 18, 14.5, 18), turning: sink },
    shank: { d: line(12, 18, 12, 20), turning: { d: line(12, 20.5, 12, 20.5), opacity: 0 } },
    board: { d: line(3, 21, 21, 21) },
  },
  loops: {
    turning: (t) => ({ spinL: { opacity: 0.7 + 0.3 * Math.cos(t / 160) }, spinR: { opacity: 0.7 - 0.3 * Math.cos(t / 160) } }),
  },
  transitions: {
    'idle>turning': {
      handle: { ease: 'inOut' },
      shaft: { ease: 'inOut' },
      screw: { ease: 'inOut' },
      shank: { span: 0.9 },
      spinL: { delay: 0.3, span: 0.6, ease: 'out' },
      spinR: { delay: 0.4, span: 0.6, ease: 'out' },
    },
    'turning>idle': {
      spinR: { span: 0.3 },
      spinL: { span: 0.3 },
      handle: { delay: 0.2, span: 0.8, ease: 'outBack' },
      shaft: { delay: 0.2, span: 0.8, ease: 'outBack' },
      screw: { delay: 0.2, span: 0.8, ease: 'outBack' },
      shank: { delay: 0.2, span: 0.8, ease: 'outBack' },
    },
  },
}));
