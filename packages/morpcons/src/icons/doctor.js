/** @mc-source  Doctor: idle ↔ on-call — a stethoscope drapes around the neck and a medical cross badge pops in. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, circle, line } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'doctor',
  title: 'Doctor',
  category: 'health',
  tier: 'paid',
  tags: ['doctor', 'physician', 'medic', 'nurse', 'staff'],
  states: ['idle', 'on-call'],
  duration: 560,
  parts: {
    head: { d: circle(10.5, 7, 3.5) },
    body: { d: 'M 3 21 L 3 19.5 A 4.5 4.5 0 0 1 7.5 15 L 13.5 15 A 4.5 4.5 0 0 1 18 19.5 L 18 21' },
    tube: { d: blob([[8.5, 15], [8.7, 18], [10.5, 19.2], [12.3, 18], [12.5, 15]], { closed: false }), draw: 0, 'on-call': { draw: 1 } },
    crossV: { d: line(19.5, 3, 19.5, 7), origin: [19.5, 5], scale: 0, 'on-call': { scale: 1 } },
    crossH: { d: line(17.5, 5, 21.5, 5), origin: [19.5, 5], scale: 0, 'on-call': { scale: 1 } },
  },
  transitions: {
    'idle>on-call': {
      tube: { span: 0.6, ease: 'out' },
        crossV: { delay: 0.45, span: 0.55, ease: 'outBack', pop: 0.15 },
      crossH: { delay: 0.45, span: 0.55, ease: 'outBack' },
    },
    'on-call>idle': { crossV: { span: 0.4 }, crossH: { span: 0.4 }, tube: { delay: 0.2, span: 0.6 } },
  },
}));
