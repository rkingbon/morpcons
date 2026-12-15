/** @mc-source  Alt Text: missing ↔ added — the picture squeezes up and two description lines draw in underneath it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, poly, rect } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'alt-text',
  title: 'Alt Text',
  category: 'inclusive',
  tier: 'paid',
  tags: ['alt text', 'image description', 'screen reader', 'accessibility', 'image', 'caption'],
  states: ['missing', 'added'],
  duration: 560,
  parts: {
    frame: { d: rect(3, 3, 18, 18, 2.5), added: { d: rect(3, 3, 18, 11.5, 2.5) } },
    sun: { d: circle(8.5, 8.5, 1.8), added: { d: circle(7.6, 7.2, 1.3) } },
    hill: { d: poly([3.5, 20], [14, 11], [20.5, 16.5]), added: { d: poly([3.5, 13.8], [12.6, 8], [20.5, 12.2]) } },
    t1: { d: line(3, 18, 21, 18), draw: 0, added: { draw: 1 } },
    t2: { d: line(3, 21, 14, 21), draw: 0, added: { draw: 1 } },
  },
  transitions: {
    'missing>added': {
      frame: { span: 0.55, ease: 'out' }, sun: { span: 0.55, ease: 'out' }, hill: { span: 0.55, ease: 'out' },
      t1: { delay: 0.4, span: 0.5, ease: 'out' }, t2: { delay: 0.55, span: 0.45, ease: 'out' },
    },
    'added>missing': {
      t1: { span: 0.4 }, t2: { span: 0.35 },
      frame: { delay: 0.3, span: 0.7, ease: 'outBack' }, sun: { delay: 0.3, span: 0.7, ease: 'outBack' }, hill: { delay: 0.3, span: 0.7, ease: 'outBack' },
    },
  },
}));
