/** @mc-source  Cargo Bike: idle → riding — the wheels spin and the cargo box slung between them bounces over the bumps. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, poly, rect } from '../shapes.js';

const W = [[5, 17.5], [19, 17.5]];

export default registerMorpCon(defineMorpCon({
  name: 'cargo-bike',
  title: 'Cargo Bike',
  category: 'shipping',
  tier: 'paid',
  tags: ['cargo bike', 'courier', 'bike delivery', 'last mile', 'eco delivery'],
  states: ['idle', 'riding'],
  duration: 600,
  parts: {
    ...Object.fromEntries(W.map(([x, y], i) => [`w${i}`, { d: circle(x, y, 3) }])),
    ...Object.fromEntries(W.map(([x, y], i) => [`k${i}`, { d: line(x, y - 1.2, x, y + 1.2), origin: [x, y], riding: { rotate: 180 } }])),
    frame: { d: poly([5, 17.5], [7, 9.5], [8.5, 17.5]) },
    seat: { d: line(5.5, 9, 8.5, 9) },
    fork: { d: poly([19, 17.5], [17.5, 7.5], [15.5, 7.5]) },
    box: { d: rect(10.5, 11, 6, 6, 1) },
  },
  loops: {
    riding: (t) => ({ k0: { rotate: t * 0.6 }, k1: { rotate: t * 0.6 }, box: { y: -0.5 * Math.abs(Math.sin(t / 140)) } }),
  },
  transitions: {
    'idle>riding': { k0: { span: 1, ease: 'in' }, k1: { span: 1, ease: 'in' }, box: { delay: 0.3, span: 0.4, hop: 1 } },
    'riding>idle': { k0: { span: 1, ease: 'out' }, k1: { span: 1, ease: 'out' } },
  },
}));
