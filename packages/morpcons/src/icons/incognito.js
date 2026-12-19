/** @mc-source  Incognito: off ↔ on — the tipped-up hat drops down level over the glasses and the lenses go dark. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle } from '../shapes.js';

const hat = { origin: [12, 10], y: -1, rotate: -12, on: { y: 0.5, rotate: 0 } };

export default registerMorpCon(defineMorpCon({
  name: 'incognito',
  title: 'Incognito',
  category: 'privacy',
  tier: 'free',
  tags: ['incognito', 'private browsing', 'anonymous', 'spy', 'hidden', 'private mode'],
  states: ['off', 'on'],
  duration: 620,
  parts: {
    crown: { d: 'M 6.5 10 L 7.8 5 A 1.6 1.6 0 0 1 9.4 3.8 L 14.6 3.8 A 1.6 1.6 0 0 1 16.2 5 L 17.5 10', ...hat },
    brim: { d: 'M 2 10 L 22 10', ...hat },
    lensL: { d: circle(7, 16.5, 3), on: { fill: 1 } },
    lensR: { d: circle(17, 16.5, 3), on: { fill: 1 } },
    bridge: { d: 'M 10 16.5 C 11 15.5 13 15.5 14 16.5' },
  },
  timing: { crown: { span: 0.7, ease: 'outBack' }, brim: { span: 0.7, ease: 'outBack' }, lensL: { delay: 0.4, span: 0.6 }, lensR: { delay: 0.4, span: 0.6 } },
  transitions: { 'on>off': { lensL: { delay: 0, span: 0.5 }, lensR: { delay: 0, span: 0.5 }, crown: { delay: 0.3, span: 0.7 }, brim: { delay: 0.3, span: 0.7 } } },
}));
