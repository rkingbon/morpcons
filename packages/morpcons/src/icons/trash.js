/** @mc-source  Delete → Deleted — the lid hops, the bin empties into a check. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'trash',
  title: 'Delete',
  category: 'documents',
  tier: 'paid',
  tags: ['trash', 'delete', 'remove', 'bin', 'deleted', 'discard'],
  states: ['idle', 'deleted'],
  duration: 620,
  parts: {
    lid: { d: line(3.5, 6, 20.5, 6), origin: [4, 6] },
    handle: { d: 'M 9 6 L 9 4 A 1 1 0 0 1 10 3 L 14 3 A 1 1 0 0 1 15 4 L 15 6', origin: [4, 6] },
    can: { d: 'M 5.5 6 L 6.4 19.2 A 2 2 0 0 0 8.4 21 L 15.6 21 A 2 2 0 0 0 17.6 19.2 L 18.5 6' },
    lineL: { d: line(10, 10.5, 10, 16.5), deleted: { draw: 0 } },
    lineR: { d: line(14, 10.5, 14, 16.5), deleted: { draw: 0 } },
    check: { d: poly([8.6, 13.6], [11, 16], [15.6, 11]), draw: 0, deleted: { draw: 1 } },
  },
  transitions: {
    'idle>deleted': {
      lid: { hop: 3, wiggle: -10, span: 0.7 },
      handle: { hop: 3, wiggle: -10, span: 0.7 },
      lineL: { span: 0.4 },
      lineR: { delay: 0.08, span: 0.4 },
      check: { delay: 0.5, span: 0.5, ease: 'out', pop: 0.15 },
    },
    'deleted>idle': { check: { span: 0.4 }, lineL: { delay: 0.3, span: 0.5 }, lineR: { delay: 0.38, span: 0.5 } },
  },
}));
