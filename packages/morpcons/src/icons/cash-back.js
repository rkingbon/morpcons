/** @mc-source  Cash Back: idle ↔ earned — the card makes room and a coin rolls out of its corner with a turn, cutting a gap in the card. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, rect } from '../shapes.js';

const cut = { mask: 'gap' };

export default registerMorpCon(defineMorpCon({
  name: 'cash-back',
  title: 'Cash Back',
  category: 'money',
  tier: 'paid',
  tags: ['cashback', 'rewards', 'rebate', 'earn', 'bonus'],
  states: ['idle', 'earned'],
  revert: { earned: 1800 },
  duration: 620,
  parts: {
    gap: { role: 'mask', d: circle(13, 12, 0.1), fill: 1, maskWidth: 2, earned: { d: circle(17, 16.5, 5) } },
    card: { d: rect(2, 5, 20, 14, 2.5), ...cut, earned: { d: rect(2, 4, 16, 11.5, 2.5) } },
    stripe: { d: line(2, 9, 22, 9), ...cut, earned: { d: line(2, 7.8, 18, 7.8) } },
    coin: { d: circle(13, 12, 0.1), opacity: 0, earned: { d: circle(17, 16.5, 4.5), opacity: 1 } },
    mark: { d: line(13, 12, 13, 12.01), origin: [17, 16.5], opacity: 0, earned: { d: line(17, 15, 17, 18), opacity: 1 } },
  },
  transitions: {
    'idle>earned': {
      card: { span: 0.5 }, stripe: { span: 0.5 },
      gap: { delay: 0.2, span: 0.8, ease: 'outBack' }, coin: { delay: 0.2, span: 0.8, ease: 'outBack' }, mark: { delay: 0.2, span: 0.8, ease: 'outBack' },
    },
    'earned>idle': { gap: { span: 0.6, ease: 'in' }, coin: { span: 0.6, ease: 'in' }, mark: { span: 0.6, ease: 'in' }, card: { delay: 0.4, span: 0.6 }, stripe: { delay: 0.4, span: 0.6 } },
  },
}));
