/** @mc-source  Scheduled Payment: idle ↔ scheduled — the coin makes room, a clock badge pops onto its corner and the hand sweeps a full turn. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line } from '../shapes.js';

const f = (n) => Math.round(n * 1000) / 1000;
const dollar = (cx, cy, k) => {
  const p = (x, y) => `${f(cx + (x - 12) * k)} ${f(cy + (y - 12) * k)}`;
  return `M ${p(15, 9.2)} C ${p(14.5, 8.2)} ${p(13.4, 7.6)} ${p(12, 7.6)} C ${p(10.3, 7.6)} ${p(9.1, 8.5)} ${p(9.1, 9.9)} C ${p(9.1, 12.7)} ${p(14.9, 11.3)} ${p(14.9, 14.1)} C ${p(14.9, 15.5)} ${p(13.7, 16.4)} ${p(12, 16.4)} C ${p(10.6, 16.4)} ${p(9.5, 15.8)} ${p(9, 14.8)} M ${p(12, 5.8)} L ${p(12, 18.2)}`;
};
const B = [17, 17];
const cut = { mask: 'gap' };
const badge = { origin: B, scale: 0, scheduled: { scale: 1 } };

export default registerMorpCon(defineMorpCon({
  name: 'scheduled-payment',
  title: 'Scheduled Payment',
  category: 'money',
  tier: 'paid',
  tags: ['scheduled', 'autopay', 'future payment', 'standing order', 'due'],
  states: ['idle', 'scheduled'],
  duration: 700,
  parts: {
    gap: { role: 'mask', d: circle(...B, 0.1), fill: 1, scheduled: { d: circle(...B, 5) } },
    coin: { d: circle(12, 12, 9), ...cut, scheduled: { d: circle(10, 10, 7.5) } },
    sign: { d: dollar(12, 12, 0.6), ...cut, scheduled: { d: dollar(10, 10, 0.5) } },
    clock: { d: circle(...B, 4.5), ...badge },
    hand: { d: `M ${B[0]} ${B[1]} L ${B[0]} ${B[1] - 2.2} M ${B[0]} ${B[1]} L ${B[0] + 1.6} ${B[1]}`, ...badge, scheduled: { scale: 1, rotate: 360 } },
  },
  transitions: {
    'idle>scheduled': {
      coin: { span: 0.45 }, sign: { span: 0.45 }, gap: { delay: 0.25, span: 0.4, ease: 'outBack' },
      clock: { delay: 0.25, span: 0.4, ease: 'outBack' },
      hand: { delay: 0.25, span: 0.75, ease: 'inOut' },
    },
    'scheduled>idle': { clock: { span: 0.4, ease: 'in' }, hand: { span: 0.4, ease: 'in' }, gap: { span: 0.4, ease: 'in' }, coin: { delay: 0.3, span: 0.7 }, sign: { delay: 0.3, span: 0.7 } },
  },
}));
