/** @mc-source  Space Helmet: closed ↔ open — the visor slides up into the dome and its glint slips away. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, line, rect } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'space-helmet',
  title: 'Space Helmet',
  category: 'lab',
  tier: 'paid',
  tags: ['astronaut', 'helmet', 'space', 'visor', 'explore'],
  states: ['closed', 'open'],
  duration: 560,
  parts: {
    shell: { d: arc(12, 11, 8.5, 130, 410) },
    collar: { d: rect(5, 17.5, 14, 3.5, 1.5) },
    visor: { d: rect(7, 7, 10, 8, 3.5), open: { d: rect(8, 5, 8, 2.4, 1.2) } },
    glint: { d: line(13.6, 9, 14.8, 10.2), open: { y: -3.5, opacity: 0 } },
  },
  transitions: {
    'closed>open': { glint: { span: 0.35, ease: 'in' }, visor: { delay: 0.1, span: 0.9, ease: 'outBack' } },
    'open>closed': { visor: { span: 0.7, ease: 'outBack' }, glint: { delay: 0.55, span: 0.45, ease: 'out', pop: 0.6 } },
  },
}));
