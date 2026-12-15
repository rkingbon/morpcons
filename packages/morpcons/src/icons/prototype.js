/** @mc-source  Prototype: idle ↔ linked — a connection arrow draws out of the first frame and drops onto the second. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { poly, rect } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'prototype',
  title: 'Prototype',
  category: 'creative',
  tier: 'paid',
  tags: ['prototype', 'link', 'flow', 'interaction'],
  states: ['idle', 'linked'],
  duration: 560,
  parts: {
    a: { d: rect(3, 3, 8, 7.5, 1.5) },
    b: { d: rect(13, 14.5, 8, 6.5, 1.5) },
    link: { d: 'M 13.5 6.75 C 16 6.75 17 7.5 17 11', draw: 0, opacity: 0, linked: { draw: 1, opacity: 1 } },
    head: { d: poly([15, 9], [17, 11], [19, 9]), opacity: 0, y: -1.5, linked: { opacity: 1, y: 0 } },
  },
  transitions: {
    'idle>linked': {
      link: { span: 0.55, ease: 'out' },
      head: { delay: 0.45, span: 0.4, ease: 'out' },
      b: { delay: 0.7, span: 0.3, pop: 0.08 },
    },
    'linked>idle': {
      head: { span: 0.35 },
      link: { delay: 0.2, span: 0.6 },
    },
  },
}));
