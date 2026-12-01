/** @mc-source  Diacritic: plain ↔ accented — an acute accent drops onto the e and settles with a bounce. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, line } from '../shapes.js';

const e = blob([[7.5, 15, 0], [16.5, 15, 0], [16.1, 12], [12, 9.6], [7.8, 12.2], [7.9, 17.2], [12, 20.5], [16, 19]], { closed: false });

export default registerMorpCon(defineMorpCon({
  name: 'diacritic',
  title: 'Diacritic',
  category: 'type',
  tier: 'paid',
  tags: ['accent', 'diacritic', 'special characters', 'umlaut', 'language', 'letter'],
  states: ['plain', 'accented'],
  duration: 560,
  parts: {
    e: { d: e },
    accent: { d: line(11, 6.6, 14.2, 3.4), y: -5, opacity: 0, accented: { y: 0, opacity: 1 } },
  },
  transitions: {
    'plain>accented': { accent: { ease: 'spring' }, e: { delay: 0.35, span: 0.4, ease: 'out', pop: -0.05 } },
    'accented>plain': { accent: { span: 0.6, ease: 'in' } },
  },
}));
