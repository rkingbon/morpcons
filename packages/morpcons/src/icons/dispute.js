/** @mc-source  Payment Dispute: open ↔ resolved — the alert badge on the card wobbles, its dot drops away and the bar bends into a check. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, poly, rect } from '../shapes.js';

const B = [17, 16.5];
const cut = { mask: 'gap' };
const badge = { origin: B };

export default registerMorpCon(defineMorpCon({
  name: 'dispute',
  title: 'Payment Dispute',
  category: 'money',
  tier: 'paid',
  tags: ['dispute', 'chargeback', 'claim', 'problem', 'resolution'],
  states: ['open', 'resolved'],
  duration: 600,
  parts: {
    gap: { role: 'mask', d: circle(...B, 5.5), fill: 1 },
    card: { d: rect(2, 4, 16, 11.5, 2.5), ...cut },
    stripe: { d: line(2, 7.8, 18, 7.8), ...cut },
    ring: { d: circle(...B, 4.5), ...badge },
    bar: { d: poly([17, 14], [17, 15.25], [17, 16.5]), ...badge, resolved: { d: poly([15, 16.6], [16.5, 18.1], [19.2, 15.2]) } },
    dot: { d: circle(17, 19, 0.9), fill: 1, ...badge, resolved: { opacity: 0 } },
  },
  transitions: {
    'open>resolved': {
      ring: { span: 0.5, wiggle: 14 }, bar: { span: 0.5, wiggle: 14 }, dot: { span: 0.3, wiggle: 14 },
    },
    'resolved>open': { bar: { span: 0.6 }, dot: { delay: 0.4, span: 0.6 }, ring: { delay: 0.4, span: 0.6, wiggle: 12 } },
  },
}));
