/** @mc-source  Phone: idle → ringing → ended — the handset rattles with sound waves, then tips over to hang up. */
import { defineMorpCon, registerMorpCon } from '../core.js';

const handset =
  'M 22 16.92 L 22 19.92 A 2 2 0 0 1 19.82 21.92 A 19.79 19.79 0 0 1 11.19 18.85 A 19.5 19.5 0 0 1 5.19 12.85 A 19.79 19.79 0 0 1 2.12 4.18 A 2 2 0 0 1 4.11 2 L 7.11 2 A 2 2 0 0 1 9.11 3.72 A 12.84 12.84 0 0 0 9.81 6.53 A 2 2 0 0 1 9.36 8.64 L 8.09 9.91 A 16 16 0 0 0 14.09 15.91 L 15.36 14.64 A 2 2 0 0 1 17.47 14.19 A 12.84 12.84 0 0 0 20.28 14.89 A 2 2 0 0 1 22 16.92 Z';

export default registerMorpCon(defineMorpCon({
  name: 'phone',
  title: 'Phone',
  category: 'communication',
  tier: 'paid',
  tags: ['phone', 'call', 'ringing', 'hang up', 'end call', 'telephone', 'incoming', 'contact'],
  states: ['idle', 'ringing', 'ended'],
  duration: 520,
  parts: {
    handset: { d: handset, origin: [12, 12], ended: { rotate: 135, scale: 0.9, y: 1.5 } },
    near: { d: 'M 14.05 6 A 5 5 0 0 1 18 9.95', draw: 0, ringing: { draw: 1 } },
    far: { d: 'M 14.05 2 A 9 9 0 0 1 22 9.94', draw: 0, ringing: { draw: 1 } },
  },
  transitions: {
    'idle>ringing': { handset: { wiggle: 12 }, near: { delay: 0.2, span: 0.5, ease: 'out' }, far: { delay: 0.4, span: 0.6, ease: 'out' } },
    'ringing>ended': { far: { span: 0.3 }, near: { span: 0.3 }, handset: { delay: 0.15, span: 0.85, ease: 'outBack' } },
    'ended>idle': { handset: { ease: 'outBack' } },
  },
  loops: {
    ringing: (t) => {
      const p = t % 1300;
      const buzz = p < 520 ? 9 * Math.sin(p / 26) * Math.sin((p / 520) * Math.PI) : 0;
      return {
        handset: { rotate: buzz },
        near: { opacity: 0.6 + 0.4 * Math.cos(t / 210) },
        far: { opacity: 0.6 + 0.4 * Math.cos(t / 210 - 1.1) },
      };
    },
  },
}));
