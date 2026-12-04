/** @mc-source  Letter Blanks: empty ↔ spelled — three underscores wait while the letters L, I and T drop onto them one by one. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly } from '../shapes.js';

const drop = (d) => ({ d, opacity: 0, y: -7, spelled: { opacity: 1, y: 0 } });

export default registerMorpCon(defineMorpCon({
  name: 'letter-blanks',
  title: 'Letter Blanks',
  category: 'type',
  tier: 'paid',
  tags: ['word puzzle', 'blanks', 'spell', 'guess', 'hangman', 'letters'],
  states: ['empty', 'spelled'],
  duration: 640,
  parts: {
    b1: { d: line(3.5, 20, 7.5, 20) },
    b2: { d: line(10, 20, 14, 20) },
    b3: { d: line(16.5, 20, 20.5, 20) },
    l: drop(poly([3.5, 5.5], [3.5, 15], [7.5, 15])),
    i: drop(poly([12, 5.5], [12, 5.5], [12, 10], [12, 15], [12, 15])),
    t: drop(poly([16.3, 5.5], [18.5, 5.5], [20.7, 5.5], [18.5, 5.5], [18.5, 15])),
  },
  transitions: {
    'empty>spelled': {
      l: { span: 0.55, ease: 'outBack' },
      i: { delay: 0.2, span: 0.55, ease: 'outBack' },
      t: { delay: 0.4, span: 0.55, ease: 'outBack' },
    },
    'spelled>empty': {
      t: { span: 0.5, ease: 'in' },
      i: { delay: 0.15, span: 0.5, ease: 'in' },
      l: { delay: 0.3, span: 0.5, ease: 'in' },
    },
  },
}));
