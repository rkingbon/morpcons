/** @mc-source  Wireframe: idle ↔ filled — the crossed placeholder box bends its X into an image's mountains with a sun, and the faint text bars below fill in solid. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, poly, rect } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'wireframe',
  title: 'Wireframe',
  category: 'layout',
  tier: 'paid',
  tags: ['wireframe', 'mockup', 'prototype', 'placeholder', 'sketch', 'ux'],
  states: ['idle', 'filled'],
  duration: 640,
  parts: {
    box: { d: rect(3, 3, 18, 11, 2) },
    x1: { d: poly([3.8, 3.8], [12, 8.5], [20.2, 13.2]), filled: { d: poly([3.5, 13], [9, 8], [14, 13]) } },
    x2: { d: poly([20.2, 3.8], [12, 8.5], [3.8, 13.2]), filled: { d: poly([20.5, 11.5], [16.5, 8.5], [12.5, 11.5]) } },
    sun: { d: circle(16.5, 6.5, 0.6), fill: 1, opacity: 0, scale: 0, origin: [16.5, 6.5], filled: { opacity: 1, scale: 1 } },
    t1: { d: line(4, 17.5, 20, 17.5), opacity: 0.35, filled: { opacity: 1 } },
    t2: { d: line(4, 20.5, 14, 20.5), opacity: 0.35, filled: { opacity: 1 } },
  },
  timing: {
    x1: { span: 0.6, ease: 'outBack' },
    x2: { delay: 0.1, span: 0.6, ease: 'outBack' },
    sun: { delay: 0.45, span: 0.55, ease: 'outBack' },
    t1: { delay: 0.4, span: 0.4 },
    t2: { delay: 0.55, span: 0.4 },
  },
}));
