/** @mc-source  Net Zero: emitting ↔ balanced — the beam tipped by a CO2 cloud levels out as a leaf drops onto the raised end. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, polygon } from '../shapes.js';

const P = [12, 12.5];
const tilt = { origin: P, rotate: -13, balanced: { rotate: 0 } };

export default registerMorpCon(defineMorpCon({
  name: 'net-zero',
  title: 'Net Zero',
  category: 'ecology',
  tier: 'paid',
  tags: ['net', 'zero', 'neutral', 'balance', 'climate'],
  states: ['emitting', 'balanced'],
  duration: 700,
  parts: {
    base: { d: polygon([12, 12.5], [8.5, 20], [15.5, 20]) },
    beam: { d: line(3, 12.5, 21, 12.5), ...tilt },
    cloud: { d: 'M 4.5 11.5 A 1.8 1.8 0 0 1 5.2 8.3 A 2.3 2.3 0 0 1 9.2 8.9 A 1.4 1.4 0 0 1 9.4 11.5 Z', ...tilt },
    leaf: { d: 'M 14.6 11.5 C 14.6 8.8 16.6 7.2 19.8 7.2 C 19.8 9.9 17.8 11.5 14.6 11.5 Z', origin: P, rotate: -13, y: -7, opacity: 0, balanced: { rotate: 0, y: 0, opacity: 1 } },
  },
  timing: { leaf: { span: 0.55, ease: 'in' }, beam: { delay: 0.45, span: 0.55, ease: 'spring' }, cloud: { delay: 0.45, span: 0.55, ease: 'spring' } },
  transitions: { 'balanced>emitting': { leaf: { delay: 0, span: 0.5, ease: 'out' }, beam: { delay: 0.2, span: 0.7, ease: 'outBack' }, cloud: { delay: 0.2, span: 0.7, ease: 'outBack' } } },
}));
