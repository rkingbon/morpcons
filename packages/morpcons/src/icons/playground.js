/** @mc-source  Playground: idle ↔ running — the brackets and play button lift, the button fills and pulses, and output lines print below. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly, polygon } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'playground',
  title: 'Playground',
  category: 'developer',
  tier: 'paid',
  tags: ['playground', 'sandbox', 'repl', 'try', 'run', 'demo'],
  states: ['idle', 'running'],
  duration: 540,
  parts: {
    left: { d: poly([7, 7], [2.5, 12], [7, 17]), running: { y: -3.5 } },
    right: { d: poly([17, 7], [21.5, 12], [17, 17]), running: { y: -3.5 } },
    play: { d: polygon([10, 9], [14.5, 12], [10, 15]), origin: [12, 12], running: { y: -3.5, fill: 1 } },
    out1: { d: line(4, 20, 13, 20), draw: 0, running: { draw: 1 } },
    out2: { d: line(15.5, 20, 19, 20), draw: 0, running: { draw: 1 } },
  },
  loops: {
    running: (t) => ({ play: { scale: 1 + 0.07 * (0.5 - 0.5 * Math.cos((t / 900) * Math.PI * 2)) } }),
  },
  transitions: {
    'idle>running': { left: { span: 0.5 }, right: { span: 0.5 }, play: { span: 0.5, pop: 0.15 }, out1: { delay: 0.45, span: 0.4, ease: 'linear' }, out2: { delay: 0.8, span: 0.2, ease: 'linear' } },
    'running>idle': { out2: { span: 0.2 }, out1: { span: 0.4 }, left: { delay: 0.3, span: 0.7 }, right: { delay: 0.3, span: 0.7 }, play: { delay: 0.3, span: 0.7 } },
  },
}));
