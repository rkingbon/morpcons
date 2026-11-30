/** @mc-source  Phone → Tablet → Laptop — the screen stretches from pocket size to tablet to a laptop lid, and the home bar grows into the keyboard base. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, rect } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'phone-laptop',
  title: 'Phone to Laptop',
  category: 'tech',
  tier: 'paid',
  tags: ['phone', 'tablet', 'laptop', 'devices', 'responsive', 'mobile', 'desktop', 'screen', 'breakpoint'],
  states: ['phone', 'tablet', 'laptop'],
  duration: 620,
  parts: {
    screen: {
      d: rect(7, 2.5, 10, 19, 2.4),
      tablet: { d: rect(3, 4.5, 18, 15, 2.2) },
      laptop: { d: rect(4, 4, 16, 11.5, 1.6) },
    },
    // Home bar → keyboard base.
    bar: {
      d: line(11, 18, 13, 18),
      tablet: { d: line(10.5, 16, 13.5, 16) },
      laptop: { d: line(2.5, 19, 21.5, 19) },
    },
    cam: { d: circle(12, 5.6, 0.7), fill: 1, origin: [12, 5.6], tablet: { d: circle(12, 7.4, 0.7) }, laptop: { d: circle(12, 7, 0.7), scale: 0 } },
  },
  timing: {
    screen: { ease: 'outBack', span: 0.8 },
    bar: { delay: 0.15, span: 0.85, ease: 'outBack' },
    cam: { delay: 0.1, span: 0.7 },
  },
  transitions: {
    'tablet>laptop': {
      cam: { span: 0.3 },
      screen: { span: 0.75, ease: 'outBack' },
      bar: { delay: 0.2, span: 0.8, ease: 'outBack', hop: 1 },
    },
    'laptop>tablet': {
      bar: { span: 0.6, ease: 'inOut' },
      screen: { delay: 0.1, span: 0.8, ease: 'outBack' },
      cam: { delay: 0.6, span: 0.4, ease: 'outBack' },
    },
    'phone>laptop': {
      cam: { span: 0.3 },
      screen: { span: 0.8, ease: 'outBack' },
      bar: { delay: 0.2, span: 0.8, ease: 'outBack', hop: 1 },
    },
    'laptop>phone': {
      bar: { span: 0.6, ease: 'inOut' },
      screen: { delay: 0.1, span: 0.8, ease: 'outBack' },
      cam: { delay: 0.6, span: 0.4, ease: 'outBack' },
    },
  },
}));
