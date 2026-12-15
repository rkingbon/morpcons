/** @mc-source  Colorblind Mode: off ↔ on — the circle's two shaded halves trade tint for pattern: the light half fades and stripes draw across it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line } from '../shapes.js';

const halfL = 'M 12 3 A 9 9 0 0 0 12 21 Z';
const halfR = 'M 12 3 A 9 9 0 0 1 12 21 Z';

export default registerMorpCon(defineMorpCon({
  name: 'colorblind-mode',
  title: 'Colorblind Mode',
  category: 'inclusive',
  tier: 'paid',
  tags: ['colorblind', 'color vision', 'deuteranopia', 'filters', 'palette', 'vision'],
  states: ['off', 'on'],
  duration: 560,
  parts: {
    left: { d: halfL, fill: 1 },
    tint: { d: halfR, fill: 1, opacity: 0.3, on: { opacity: 0 } },
    ring: { d: circle(12, 12, 9) },
    h1: { d: line(13, 8, 16.5, 4.5), draw: 0, on: { draw: 1 } },
    h2: { d: line(13, 14, 19.8, 7.2), draw: 0, on: { draw: 1 } },
    h3: { d: line(13, 20, 19.8, 13.2), draw: 0, on: { draw: 1 } },
  },
  transitions: {
    'off>on': {
      tint: { span: 0.5 },
      h1: { delay: 0.3, span: 0.4, ease: 'out' }, h2: { delay: 0.42, span: 0.4, ease: 'out' }, h3: { delay: 0.54, span: 0.46, ease: 'out' },
      left: { pop: 0.04 },
    },
    'on>off': { h3: { span: 0.4 }, h2: { delay: 0.1, span: 0.4 }, h1: { delay: 0.2, span: 0.4 }, tint: { delay: 0.45, span: 0.55 } },
  },
}));
