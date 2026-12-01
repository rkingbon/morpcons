/** @mc-source  Specimen Jar: empty ↔ preserved — a leaf drops in, the liquid rises over it and the lid screws on. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, rect } from '../shapes.js';

const leaf = 'M 9 18.5 C 9 14.8 11.4 12.6 15.2 12.6 C 15.2 16.4 12.8 18.5 9 18.5 Z';
const DROP = { y: -10, opacity: 0, preserved: { y: 0, opacity: 1 } };

export default registerMorpCon(defineMorpCon({
  name: 'specimen-jar',
  title: 'Specimen Jar',
  category: 'lab',
  tier: 'paid',
  tags: ['specimen', 'jar', 'sample', 'biology', 'collection'],
  states: ['empty', 'preserved'],
  duration: 650,
  parts: {
    lid: { d: rect(6.5, 3, 11, 2.5, 1), origin: [6.5, 5.5], y: -1, rotate: -14, preserved: { y: 0, rotate: 0 } },
    body: { d: rect(5, 7.5, 14, 13.5, 3) },
    liquid: { d: line(5, 18, 19, 18), opacity: 0, preserved: { d: line(5, 10.8, 19, 10.8), opacity: 1 } },
    leaf: { d: leaf, ...DROP },
    rib: { d: line(9, 18.5, 12.6, 15), ...DROP },
  },
  transitions: {
    'empty>preserved': {
      leaf: { span: 0.4, ease: 'in' },
      rib: { span: 0.4, ease: 'in' },
      liquid: { delay: 0.3, span: 0.45, ease: 'out' },
      lid: { delay: 0.6, span: 0.4, ease: 'outBack', wiggle: 6 },
    },
    'preserved>empty': {
      lid: { span: 0.45, ease: 'outBack' },
      liquid: { delay: 0.25, span: 0.45, ease: 'in' },
      leaf: { delay: 0.5, span: 0.5, ease: 'in' },
      rib: { delay: 0.5, span: 0.5, ease: 'in' },
    },
  },
}));
