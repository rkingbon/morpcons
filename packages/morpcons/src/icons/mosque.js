/** @mc-source  Mosque: idle ↔ lit — the dome fills softly and a crescent finial rises on top of the minaret. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, line } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'mosque',
  title: 'Mosque',
  category: 'architecture',
  tier: 'paid',
  tags: ['mosque', 'worship', 'religion', 'dome', 'minaret'],
  states: ['idle', 'lit'],
  duration: 620,
  parts: {
    base: { d: line(3, 21, 21, 21) },
    hall: { d: 'M 4 21 L 4 14 L 14 14 L 14 21' },
    dome: { d: 'M 4.5 14 C 4.5 9.5 9 9 9 5 C 9 9 13.5 9.5 13.5 14 Z', origin: [9, 14], lit: { fill: 1 } },
    door: { d: 'M 7.5 21 L 7.5 18.5 A 1.5 1.5 0 0 1 10.5 18.5 L 10.5 21' },
    minaret: { d: 'M 16.5 21 L 16.5 11 L 18 8 L 19.5 11 L 19.5 21' },
    crescent: { d: arc(18, 3.6, 1.8, 10, 170), origin: [18, 4.5], opacity: 0, y: 3, scale: 0.6, lit: { opacity: 1, y: 0, scale: 1 } },
  },
  transitions: {
    'idle>lit': {
      dome: { span: 0.7, ease: 'inOut' },
      crescent: { delay: 0.4, span: 0.6, ease: 'outBack' },
    },
    'lit>idle': {
      crescent: { span: 0.45, ease: 'in' },
      dome: { delay: 0.25, span: 0.75 },
    },
  },
}));
