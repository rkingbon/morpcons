/** @mc-source  Wheelbarrow: empty ↔ full — a mound of soil drops into the tray while the wheel rolls a quarter turn. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, circle, line, polygon } from '../shapes.js';

const W = [16.5, 18.5]; // wheel centre
const mound = blob([[8, 6], [10.5, 3.5], [13.5, 2.5], [16.5, 3.5], [19, 6]], { closed: false });

export default registerMorpCon(defineMorpCon({
  name: 'wheelbarrow',
  title: 'Wheelbarrow',
  category: 'outdoors',
  tier: 'paid',
  tags: ['wheelbarrow', 'garden', 'soil', 'haul', 'yard'],
  states: ['empty', 'full'],
  duration: 600,
  parts: {
    tray: { d: polygon([6, 6.5], [21, 6.5], [18, 12.5], [10, 12.5]) },
    handle: { d: line(10, 12.5, 2.5, 17.5) },
    leg: { d: line(13, 12.5, 12, 20.5) },
    wheel: { d: circle(W[0], W[1], 2.8) },
    spoke: { d: line(W[0], W[1], W[0], W[1] - 1.4), origin: W, full: { rotate: 90 } },
    soil: { d: mound, draw: 0, y: -3, opacity: 0, full: { draw: 1, y: 0, opacity: 1 } },
  },
  transitions: {
    'empty>full': {
      soil: { span: 0.6, ease: 'outBack' },
      tray: { delay: 0.5, span: 0.5, shake: 0.3 },
      spoke: { delay: 0.1, span: 0.8, ease: 'inOut' },
    },
    'full>empty': {
      soil: { span: 0.5, ease: 'in' },
      spoke: { delay: 0.1, span: 0.8, ease: 'inOut' },
    },
  },
}));
