/** @mc-source  Wallet: closed ↔ open — the clasp unsnaps and a card slides up out of the pocket. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, polygon, rect } from '../shapes.js';

// The card is tilted by building its corners (masks follow their part's transform,
// so the card moves by morphing `d`, never by rotate / y).
const tilt = (-9 * Math.PI) / 180;
const rot = (x, y, cx, cy) => [cx + (x - cx) * Math.cos(tilt) - (y - cy) * Math.sin(tilt), cy + (x - cx) * Math.sin(tilt) + (y - cy) * Math.cos(tilt)];
const card = (dy) => {
  const c = [12, 7.5 + dy];
  const p = (x, y) => rot(x, y + dy, ...c);
  return {
    body: polygon(p(6, 3.5), p(18, 3.5), p(18, 11.5), p(6, 11.5)),
    stripe: line(...p(6, 6.5), ...p(18, 6.5)),
  };
};
const shut = card(7.5);
const out = card(0);

export default registerMorpCon(defineMorpCon({
  name: 'wallet',
  title: 'Wallet',
  category: 'commerce',
  tier: 'paid',
  tags: ['wallet', 'payment', 'money', 'balance', 'card', 'pay', 'open', 'funds'],
  states: ['closed', 'open'],
  duration: 600,
  parts: {
    pocket: { role: 'mask', d: rect(3, 9.5, 18, 11, 2.5), fill: 1, maskWidth: 2 },
    card: { d: shut.body, mask: 'pocket', open: { d: out.body } },
    stripe: { d: shut.stripe, mask: 'pocket', open: { d: out.stripe } },
    body: { d: rect(3, 9.5, 18, 11, 2.5), origin: [12, 20.5] },
    clasp: {
      d: 'M 21 12.5 L 17 12.5 A 2.5 2.5 0 0 0 17 17.5 L 21 17.5',
      open: { d: 'M 21 13 L 18.5 13 A 2 2 0 0 0 18.5 17 L 21 17' },
    },
  },
  transitions: {
    'closed>open': {
      clasp: { span: 0.4, ease: 'out' },
      card: { delay: 0.2, span: 0.8, ease: 'outBack' },
      stripe: { delay: 0.2, span: 0.8, ease: 'outBack' },
      body: { delay: 0.2, span: 0.5, pop: 0.04 },
    },
    'open>closed': { card: { span: 0.6, ease: 'in' }, stripe: { span: 0.6, ease: 'in' }, clasp: { delay: 0.55, span: 0.45, ease: 'outBack' } },
  },
}));
