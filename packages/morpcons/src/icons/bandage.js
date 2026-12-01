/** @mc-source  Bandage: idle → applied — the strip turns and presses flat onto the cut, hiding it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, rect } from '../shapes.js';

// Drawn horizontally around (12, 12); the strip is short and lifted in idle.
const idle = { rotate: -25, x: -3, y: -3 };
const on = { rotate: -45, x: 0.4, y: 0.4 };

export default registerMorpCon(defineMorpCon({
  name: 'bandage',
  title: 'Bandage',
  category: 'health',
  tier: 'free',
  tags: ['bandage', 'plaster', 'band-aid', 'wound', 'heal'],
  states: ['idle', 'applied'],
  duration: 560,
  parts: {
    cut: { d: line(12.2, 16.8, 16.8, 12.2), applied: { draw: 0, opacity: 0 } },
    strip: { d: rect(5, 8.75, 14, 6.5, 3.25), ...idle, applied: { d: rect(3.5, 8.5, 17, 7, 3.5), ...on } },
    padL: { d: line(10, 8.75, 10, 15.25), ...idle, applied: { d: line(9.5, 8.5, 9.5, 15.5), ...on } },
    padR: { d: line(14, 8.75, 14, 15.25), ...idle, applied: { d: line(14.5, 8.5, 14.5, 15.5), ...on } },
  },
  timing: { strip: { ease: 'out' }, padL: { ease: 'out' }, padR: { ease: 'out' } },
  transitions: {
    'idle>applied': { cut: { delay: 0.45, span: 0.3 }, strip: { span: 0.8 }, padL: { span: 0.8 }, padR: { span: 0.8 } },
    'applied>idle': { cut: { delay: 0.5, span: 0.5 } },
  },
}));
