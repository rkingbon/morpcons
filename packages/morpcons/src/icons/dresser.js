/** @mc-source  Dresser: closed ↔ open — the middle drawer slides out toward you, showing its sides, then settles back in. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly, rect } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'dresser',
  title: 'Dresser',
  category: 'household',
  tier: 'paid',
  tags: ['dresser', 'drawers', 'chest', 'storage', 'furniture'],
  states: ['closed', 'open'],
  duration: 560,
  parts: {
    pull: { role: 'mask', d: rect(4, 9.5, 16, 5.5, 0), fill: 1, open: { d: rect(2.5, 11, 19, 6, 1) } },
    body: { d: rect(4, 3, 16, 17, 1.5), mask: 'pull' },
    top: { d: line(4, 9.5, 20, 9.5) },
    bottom: { d: line(4, 15, 20, 15), mask: 'pull' },
    h1: { d: line(10.5, 6.3, 13.5, 6.3) },
    h3: { d: line(10.5, 17.5, 13.5, 17.5), mask: 'pull' },
    drawer: { d: rect(4, 9.5, 16, 5.5, 0), open: { d: rect(2.5, 11, 19, 6, 1) } },
    sides: { d: `${poly([4, 9.5], [4, 9.5])} ${poly([20, 9.5], [20, 9.5])}`, opacity: 0, open: { d: `${poly([4, 9.5], [2.5, 11])} ${poly([20, 9.5], [21.5, 11])}`, opacity: 1 } },
    h2: { d: line(10.5, 12.3, 13.5, 12.3), open: { d: line(10, 14, 14, 14) } },
    legs: { d: `${line(6, 20, 6, 21.5)} ${line(18, 20, 18, 21.5)}` },
  },
  transitions: {
    'closed>open': { pull: { span: 0.6, ease: 'outBack' }, drawer: { span: 0.6, ease: 'outBack' }, sides: { span: 0.6, ease: 'outBack' }, h2: { span: 0.6, ease: 'outBack' } },
    'open>closed': { pull: { span: 0.5, ease: 'in' }, drawer: { span: 0.5, ease: 'in' }, sides: { span: 0.5, ease: 'in' }, h2: { span: 0.5, ease: 'in' } },
  },
}));
