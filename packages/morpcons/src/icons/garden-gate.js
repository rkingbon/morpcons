/** @mc-source  Garden Gate: closed ↔ open — the Z-braced panel swings out on its left hinge and foreshortens toward the viewer, opening a gap at the latch post. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'garden-gate',
  title: 'Garden Gate',
  category: 'outdoors',
  tier: 'paid',
  tags: ['gate', 'fence', 'garden', 'yard', 'entrance'],
  states: ['closed', 'open'],
  duration: 600,
  parts: {
    // Hinge post (left) and latch post (right) stay put.
    postL: { d: line(4, 6, 4, 21) },
    postR: { d: line(20, 6, 20, 21) },
    capL: { d: circle(4, 3.4, 1.1), fill: 1 },
    capR: { d: circle(20, 3.4, 1.1), fill: 1 },
    // Z-braced panel hung on the left post; open foreshortens it toward the viewer.
    stile: { d: line(16.6, 8, 16.6, 18), open: { d: line(10.6, 6, 10.6, 20.5) } },
    railT: { d: line(4, 8, 16.6, 8), open: { d: line(4, 8, 10.6, 6) } },
    railB: { d: line(4, 18, 16.6, 18), open: { d: line(4, 18, 10.6, 20.5) } },
    brace: { d: line(4, 18, 16.6, 8), open: { d: line(4, 18, 10.6, 6) } },
  },
  transitions: {
    'closed>open': {
      stile: { span: 0.85, ease: 'outBack' }, railT: { span: 0.85, ease: 'outBack' },
      railB: { span: 0.85, ease: 'outBack' }, brace: { span: 0.85, ease: 'outBack' },
    },
    'open>closed': {
      stile: { span: 0.75, ease: 'in' }, railT: { span: 0.75, ease: 'in' },
      railB: { span: 0.75, ease: 'in' }, brace: { span: 0.75, ease: 'in' },
      postR: { delay: 0.72, span: 0.28, shake: 0.4 },
      capR: { delay: 0.72, span: 0.28, shake: 0.4 },
    },
  },
}));
