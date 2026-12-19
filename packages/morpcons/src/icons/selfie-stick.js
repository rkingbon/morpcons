/** @mc-source  Selfie Stick: folded ↔ extended — the pole telescopes up out of the grip, lifting the phone on top. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, rect } from '../shapes.js';

const LIFT = -7;

export default registerMorpCon(defineMorpCon({
  name: 'selfie-stick',
  title: 'Selfie Stick',
  category: 'camera',
  tier: 'paid',
  tags: ['selfie', 'stick', 'pole', 'extend'],
  states: ['folded', 'extended'],
  duration: 680,
  parts: {
    phone: { d: rect(6.5, 9.5, 11, 6, 1.2), extended: { y: LIFT } },
    pole: { d: line(12, 15.5, 12, 15.5), extended: { d: line(12, 8.5, 12, 15.5) } },
    joint: { d: line(11, 15.5, 13, 15.5), opacity: 0, extended: { d: line(11, 12, 13, 12), opacity: 1 } },
    grip: { d: rect(10.5, 15.5, 3, 6, 1.5) },
  },
  timing: { phone: { span: 0.9, ease: 'outBack' }, pole: { span: 0.9, ease: 'outBack' }, joint: { span: 0.9, ease: 'outBack' } },
  transitions: { 'extended>folded': { phone: { span: 0.8, ease: 'inOut' }, pole: { span: 0.8, ease: 'inOut' }, joint: { span: 0.6, ease: 'inOut' } } },
}));
