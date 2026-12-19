/** @mc-source  Ring Binder: closed ↔ open — the cover swings left to reveal the rings and the pages inside. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, rect } from '../shapes.js';

const CLOSED = rect(5, 3, 15, 18, 2);
const ring = (y) => ({ d: rect(10, y - 1, 4, 2, 1), origin: [12, y], opacity: 0, scale: 0.3, open: { opacity: 1, scale: 1 } });
const text = (y, x2) => ({ d: line(16, y, x2, y), draw: 0, open: { draw: 1 } });

export default registerMorpCon(defineMorpCon({
  name: 'binder',
  title: 'Ring Binder',
  category: 'documents',
  tier: 'paid',
  tags: ['binder', 'ring binder', 'portfolio', 'files', 'office'],
  states: ['closed', 'open'],
  duration: 620,
  parts: {
    pages: { d: CLOSED, open: { d: rect(13, 4, 8.5, 16, 1.5) } },
    cover: { d: CLOSED, open: { d: rect(2.5, 4, 8.5, 16, 1.5) } },
    spine: { d: line(8.5, 3, 8.5, 21), open: { d: line(6.75, 4, 6.75, 20), opacity: 0 } },
    label: { d: rect(11.5, 7, 5.5, 3.5, 1), open: { d: rect(4, 7, 5.5, 3.5, 1), opacity: 0 } },
    r1: ring(8), r2: ring(12), r3: ring(16),
    t1: text(9, 19), t2: text(12.5, 19), t3: text(16, 18),
  },
  timing: { cover: { ease: 'outBack' }, pages: { ease: 'outBack' } },
  transitions: {
    'closed>open': {
      r1: { delay: 0.35, span: 0.5, ease: 'outBack' }, r2: { delay: 0.42, span: 0.5, ease: 'outBack' }, r3: { delay: 0.49, span: 0.5, ease: 'outBack' },
      t1: { delay: 0.5, span: 0.3 }, t2: { delay: 0.6, span: 0.3 }, t3: { delay: 0.7, span: 0.3 },
    },
  },
}));
