/** @mc-source  Subscription: active ↔ cancelled — the renew arrows turn one last notch and stop, and a slash cuts through. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, arcHead, line, rect } from '../shapes.js';

const slash = line(3.5, 3.5, 20.5, 20.5);
const cut = { mask: 'gap' };

export default registerMorpCon(defineMorpCon({
  name: 'subscription',
  title: 'Subscription',
  category: 'money',
  tier: 'paid',
  tags: ['subscription', 'recurring', 'plan', 'billing', 'renew'],
  states: ['active', 'cancelled'],
  duration: 560,
  parts: {
    gap: { role: 'mask', d: slash, maskWidth: 2.6, draw: 0, cancelled: { draw: 1 } },
    arcA: { d: arc(12, 12, 9, 200, 320), ...cut, cancelled: { rotate: 40 } },
    headA: { d: arcHead(12, 12, 9, 320, 3), ...cut, cancelled: { rotate: 40 } },
    arcB: { d: arc(12, 12, 9, 20, 140), ...cut, cancelled: { rotate: 40 } },
    headB: { d: arcHead(12, 12, 9, 140, 3), ...cut, cancelled: { rotate: 40 } },
    card: { d: rect(7, 9, 10, 6.5, 1.5), ...cut },
    slash: { d: slash, draw: 0, cancelled: { draw: 1 } },
  },
  transitions: {
    'active>cancelled': {
      ...Object.fromEntries(['arcA', 'headA', 'arcB', 'headB'].map((k) => [k, { span: 0.55, ease: 'out' }])),
      slash: { delay: 0.4, span: 0.6, ease: 'out' }, gap: { delay: 0.4, span: 0.6, ease: 'out' },
    },
    'cancelled>active': {
      slash: { span: 0.4 }, gap: { span: 0.4 },
      ...Object.fromEntries(['arcA', 'headA', 'arcB', 'headB'].map((k) => [k, { delay: 0.25, span: 0.75, ease: 'outBack' }])),
    },
  },
}));
