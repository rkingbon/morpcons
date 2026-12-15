/** @mc-source  Push Approval: pending ↔ approved — on the phone's prompt the deny button fades and the approve button presses in and bends into a check. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly, rect } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'push-approve',
  title: 'Push Approval',
  category: 'identity',
  tier: 'paid',
  tags: ['push approval', 'mfa prompt', 'approve login', '2fa', 'phone', 'confirm'],
  states: ['pending', 'approved'],
  duration: 600,
  parts: {
    phone: { d: rect(5, 2.5, 14, 19, 2.5) },
    notch: { d: line(11, 5.5, 13, 5.5) },
    l1: { d: line(8.5, 9, 15.5, 9) },
    l2: { d: line(8.5, 12, 13, 12) },
    deny: { d: line(8.5, 17, 10.5, 17), origin: [9.5, 17], approved: { opacity: 0, scale: 0.4 } },
    // the approve button is a flat three-point stroke that bends into a check
    approve: { d: poly([13.5, 17], [14.5, 17], [15.5, 17]), origin: [14.5, 17], approved: { d: poly([9.25, 16.75], [11.25, 18.75], [14.75, 15.25]) } },
  },
  transitions: {
    'pending>approved': {
      approve: { span: 0.75, ease: 'outBack', pop: -0.25 },
      deny: { span: 0.4, ease: 'in' },
    },
    'approved>pending': {
      approve: { span: 0.6 },
      deny: { delay: 0.4, span: 0.6, ease: 'outBack' },
    },
  },
}));
