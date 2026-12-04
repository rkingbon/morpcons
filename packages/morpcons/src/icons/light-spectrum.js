/** @mc-source  Light Spectrum: idle ↔ splitting — a light line enters the prism and fans out into three beams. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, polygon } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'light-spectrum',
  title: 'Light Spectrum',
  category: 'lab',
  tier: 'paid',
  tags: ['spectrum', 'light', 'optics', 'refraction', 'rainbow'],
  states: ['idle', 'splitting'],
  duration: 560,
  parts: {
    prism: { d: polygon([12, 4.5], [18.5, 18], [5.5, 18]) },
    beam: { d: line(2.5, 13.5, 9, 11.5) },
    out1: { d: line(14.2, 9, 21, 6.5), draw: 0, splitting: { draw: 1 } },
    out2: { d: line(15.6, 12, 21.5, 12), draw: 0, splitting: { draw: 1 } },
    out3: { d: line(17.1, 15, 21.5, 17), draw: 0, splitting: { draw: 1 } },
  },
  transitions: {
    'idle>splitting': {
      out1: { delay: 0.3, span: 0.7, ease: 'out' },
      out2: { delay: 0.4, span: 0.6, ease: 'out' },
      out3: { delay: 0.3, span: 0.7, ease: 'out' },
    },
    'splitting>idle': { out1: { span: 0.6 }, out2: { span: 0.6 }, out3: { span: 0.6 } },
  },
}));
