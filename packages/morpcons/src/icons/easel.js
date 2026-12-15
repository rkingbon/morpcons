/** @mc-source  Easel: blank ↔ painted — a wavy brush stroke sweeps across the canvas and a sun dabs on above it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, rect } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'easel',
  title: 'Easel',
  category: 'creative',
  tier: 'paid',
  tags: ['easel', 'canvas', 'painting', 'art'],
  states: ['blank', 'painted'],
  duration: 640,
  parts: {
    canvas: { d: rect(4, 3, 16, 11, 1.5) },
    legL: { d: line(8, 14, 5.5, 21) },
    legR: { d: line(16, 14, 18.5, 21) },
    legB: { d: line(12, 14, 12, 18.5) },
    wave: { d: 'M 7 10.5 C 8.5 8 10.5 8 12 10 S 15.5 11.5 17 8.5', draw: 0, painted: { draw: 1 } },
    sun: { d: circle(9, 6.5, 0.9), origin: [9, 6.5], opacity: 0, scale: 0.3, painted: { opacity: 1, scale: 1, fill: 1 } },
  },
  timing: {
    wave: { span: 0.75, ease: 'inOut' },
    sun: { delay: 0.55, span: 0.45, ease: 'outBack' },
  },
}));
