/** @mc-source  Shredder: idle ↔ shredding — the page feeds down into the shredder head and comes out below as strips. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line } from '../shapes.js';

const page = (t) => `M 7 8 L 7 ${t + 1.5} A 1.5 1.5 0 0 1 8.5 ${t} L 15.5 ${t} A 1.5 1.5 0 0 1 17 ${t + 1.5} L 17 8`;
const strip = (x, l) => ({ d: line(x, 16, x, 17.5), shredding: { d: line(x, 16, x, 16 + l) } });

export default registerMorpCon(defineMorpCon({
  name: 'shredder',
  title: 'Shredder',
  category: 'documents',
  tier: 'paid',
  tags: ['shredder', 'destroy', 'shred', 'secure delete', 'confidential'],
  states: ['idle', 'shredding'],
  duration: 600,
  parts: {
    page: { d: page(2.5), shredding: { d: page(6) } },
    head: { d: 'M 4 13 L 4 8 L 20 8 L 20 13 Z M 4 13 L 20 13' },
    s1: strip(7.5, 5.5), s2: strip(10.5, 4.5), s3: strip(13.5, 5.5), s4: strip(16.5, 4.5),
  },
  loops: {
    shredding: (t) => {
      const w = (k) => ({ y: 0.4 * Math.sin(t / 90 + k) });
      return { s1: w(0), s2: w(1.5), s3: w(3), s4: w(4.5) };
    },
  },
  transitions: {
    'idle>shredding': {
      page: { span: 0.7, ease: 'inOut' },
      s1: { delay: 0.3, span: 0.7, ease: 'out' }, s2: { delay: 0.38, span: 0.62, ease: 'out' },
      s3: { delay: 0.46, span: 0.54, ease: 'out' }, s4: { delay: 0.54, span: 0.46, ease: 'out' },
    },
  },
}));
