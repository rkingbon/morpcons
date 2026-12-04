/** @mc-source  Glasses: off ↔ on — the frames swing down from above, settle level and the lenses glint. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line } from '../shapes.js';

const off = { y: -3, rotate: -10 };
const on = { y: 0, rotate: 0 };
const O = [12, 15];

export default registerMorpCon(defineMorpCon({
  name: 'eyeglasses',
  title: 'Glasses',
  category: 'health',
  tier: 'paid',
  tags: ['glasses', 'eyewear', 'vision', 'optician', 'spectacles'],
  states: ['off', 'on'],
  duration: 600,
  parts: {
    lensL: { d: circle(6, 15, 4), origin: O, ...off, on },
    lensR: { d: circle(18, 15, 4), origin: O, ...off, on },
    bridge: { d: 'M 10 15 A 2 2 0 0 1 14 15', origin: O, ...off, on },
    templeL: { d: 'M 2.5 13 L 5 7.5 C 5.6 6.2 6.6 5.5 8 5.5', origin: O, ...off, draw: 0.5, on: { ...on, draw: 1 } },
    templeR: { d: 'M 21.5 13 L 19 7.5 C 18.4 6.2 17.4 5.5 16 5.5', origin: O, ...off, draw: 0.5, on: { ...on, draw: 1 } },
    glintL: { d: line(4.6, 15.4, 6.4, 13.6), origin: O, ...off, draw: 0, opacity: 0, on: { ...on, draw: 1, opacity: 1 } },
    glintR: { d: line(16.6, 15.4, 18.4, 13.6), origin: O, ...off, draw: 0, opacity: 0, on: { ...on, draw: 1, opacity: 1 } },
  },
  timing: {
    lensL: { span: 0.7, ease: 'outBack' },
    lensR: { span: 0.7, ease: 'outBack' },
    bridge: { span: 0.7, ease: 'outBack' },
    templeL: { span: 0.7, ease: 'outBack' },
    templeR: { span: 0.7, ease: 'outBack' },
  },
  transitions: {
    'off>on': {
      glintL: { delay: 0.55, span: 0.45, ease: 'out' },
      glintR: { delay: 0.62, span: 0.38, ease: 'out' },
    },
    'on>off': {
      glintL: { span: 0.25 },
      glintR: { span: 0.25 },
      lensL: { delay: 0.15, span: 0.85, ease: 'inOut' },
      lensR: { delay: 0.15, span: 0.85, ease: 'inOut' },
      bridge: { delay: 0.15, span: 0.85, ease: 'inOut' },
      templeL: { delay: 0.15, span: 0.85, ease: 'inOut' },
      templeR: { delay: 0.15, span: 0.85, ease: 'inOut' },
    },
  },
}));
