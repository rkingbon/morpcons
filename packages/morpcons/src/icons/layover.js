/** @mc-source  Layover: idle ↔ connecting — the stopover dot opens into a clock where the two flight arcs meet, and its hand ticks round. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, poly } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'layover',
  title: 'Layover',
  category: 'trips',
  tier: 'paid',
  tags: ['layover', 'connection', 'transfer', 'stopover', 'flight'],
  states: ['idle', 'connecting'],
  duration: 560,
  parts: {
    from: { d: circle(4, 19, 1), fill: 1 },
    to: { d: circle(20, 19, 1), fill: 1 },
    legA: { d: 'M 4 16 Q 5 9.5 9.5 9', connecting: { d: 'M 4 16 Q 4.5 10.5 7 9.5' } },
    legB: { d: 'M 14.5 9 Q 19 9.5 20 16', connecting: { d: 'M 17 9.5 Q 19.5 10.5 20 16' } },
    stop: { d: circle(12, 9, 1), fill: 1, connecting: { d: circle(12, 9, 3.5), fill: 0 } },
    hand: { d: poly([12, 7.2], [12, 9], [13.4, 9.6]), origin: [12, 9], opacity: 0, scale: 0.3, connecting: { opacity: 1, scale: 1 } },
  },
  loops: {
    connecting: (t) => ({ hand: { rotate: Math.floor(t / 500) * 30 } }),
  },
  transitions: {
    'idle>connecting': { stop: { span: 0.6, ease: 'outBack' }, legA: { span: 0.6 }, legB: { span: 0.6 }, hand: { delay: 0.45, span: 0.55, ease: 'out' } },
    'connecting>idle': { hand: { span: 0.35 }, stop: { delay: 0.2, span: 0.8 }, legA: { delay: 0.2, span: 0.8 }, legB: { delay: 0.2, span: 0.8 } },
  },
}));
