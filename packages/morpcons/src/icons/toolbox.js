/** @mc-source  Toolbox: closed ↔ open — the lid tips back on its left hinge and a screwdriver and wrench peek out of the box. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, rect } from '../shapes.js';

const HINGE = [3, 11];
const lid = rect(3, 8, 18, 3, 1);
const handle = 'M 9 8 L 9 7 C 9 6.45 9.45 6 10 6 L 14 6 C 14.55 6 15 6.45 15 7 L 15 8';
const body = 'M 3 11 L 21 11 L 21 18 C 21 19.1 20.1 20 19 20 L 5 20 C 3.9 20 3 19.1 3 18 Z';
const OPEN = -14;

export default registerMorpCon(defineMorpCon({
  name: 'toolbox',
  title: 'Toolbox',
  category: 'workshop',
  tier: 'free',
  tags: ['toolbox', 'tools', 'kit', 'repair'],
  states: ['closed', 'open'],
  duration: 560,
  parts: {
    body: { d: body },
    latch: { d: line(12, 13.5, 12, 15) },
    lid: { d: lid, origin: HINGE, open: { rotate: OPEN, x: 0.8 } },
    handle: { d: handle, origin: HINGE, open: { rotate: OPEN, x: 0.8 } },
    // tools rise out of the box (hidden behind the lid line while closed)
    driver: { d: line(16, 11, 16, 11), opacity: 0, open: { d: line(15.5, 10, 15.5, 7.5), opacity: 1 } },
    spanner: { d: line(19, 11, 19, 11), opacity: 0, open: { d: line(18.5, 10, 19, 6), opacity: 1 } },
  },
  transitions: {
    'closed>open': {
      lid: { span: 0.6, ease: 'outBack' },
      handle: { span: 0.6, ease: 'outBack' },
      driver: { delay: 0.4, span: 0.6, ease: 'outBack' },
      spanner: { delay: 0.5, span: 0.5, ease: 'outBack' },
    },
    'open>closed': {
      driver: { span: 0.4 },
      spanner: { span: 0.4 },
      lid: { delay: 0.3, span: 0.7, ease: 'in' },
      handle: { delay: 0.3, span: 0.7, ease: 'in' },
    },
  },
}));
