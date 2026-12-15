/** @mc-source  Kitchen Bin: closed ↔ open — the foot pedal presses down and the lid flips up on its back hinge. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly, polygon } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'pedal-bin',
  title: 'Kitchen Bin',
  category: 'household',
  tier: 'paid',
  tags: ['bin', 'garbage', 'trash-can', 'kitchen', 'waste'],
  states: ['closed', 'open'],
  duration: 560,
  parts: {
    body: { d: polygon([5, 12], [19, 12], [17.5, 21], [6.5, 21]) },
    lid: { d: poly([4, 9.5], [20, 9.5], [20, 10.5]), origin: [4, 10], open: { rotate: -30 } },
    knob: { d: line(10.5, 7.5, 13.5, 7.5), origin: [4, 10], open: { rotate: -30 } },
    pedal: { d: line(18, 19.5, 21, 19.5), origin: [18, 19.5], open: { rotate: 25 } },
  },
  transitions: {
    'closed>open': { pedal: { span: 0.3, ease: 'out' }, lid: { delay: 0.15, span: 0.7, ease: 'outBack' }, knob: { delay: 0.15, span: 0.7, ease: 'outBack' } },
    'open>closed': { lid: { span: 0.6, ease: 'in' }, knob: { span: 0.6, ease: 'in' }, pedal: { delay: 0.5, span: 0.4, ease: 'outBack' }, body: { delay: 0.55, span: 0.3, hop: 0.6 } },
  },
}));
