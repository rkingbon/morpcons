/** @mc-source  Outgoing Call: idle ↔ calling — the arrow shoots up-right off the handset and keeps pulsing outward. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly } from '../shapes.js';

const handset =
  'M 22 16.92 L 22 19.92 A 2 2 0 0 1 19.82 21.92 A 19.79 19.79 0 0 1 11.19 18.85 A 19.5 19.5 0 0 1 5.19 12.85 A 19.79 19.79 0 0 1 2.12 4.18 A 2 2 0 0 1 4.11 2 L 7.11 2 A 2 2 0 0 1 9.11 3.72 A 12.84 12.84 0 0 0 9.81 6.53 A 2 2 0 0 1 9.36 8.64 L 8.09 9.91 A 16 16 0 0 0 14.09 15.91 L 15.36 14.64 A 2 2 0 0 1 17.47 14.19 A 12.84 12.84 0 0 0 20.28 14.89 A 2 2 0 0 1 22 16.92 Z';
const head = (x, y) => poly([x - 4.5, y], [x, y], [x, y + 4.5]);

export default registerMorpCon(defineMorpCon({
  name: 'call-outgoing',
  title: 'Outgoing Call',
  category: 'messaging',
  tier: 'paid',
  tags: ['outgoing call', 'calling', 'dial', 'phone', 'call', 'ring out'],
  states: ['idle', 'calling'],
  duration: 520,
  parts: {
    handset: { d: handset, origin: [12, 12] },
    shaft: { d: line(14.5, 9.5, 19, 5), calling: { d: line(14.5, 9.5, 20.5, 3.5) } },
    head: { d: head(19, 5), calling: { d: head(20.5, 3.5) } },
  },
  transitions: {
    'idle>calling': {
      shaft: { span: 0.6, ease: 'outBack' },
      head: { span: 0.6, ease: 'outBack' },
      handset: { delay: 0.2, span: 0.8, wiggle: 8 },
    },
  },
  loops: {
    calling: (t) => {
      const p = (t % 1100) / 1100;
      const k = p < 0.5 ? Math.sin(p * 2 * Math.PI) : 0;
      return { head: { x: 0.9 * k, y: -0.9 * k, opacity: 1 - 0.4 * k }, shaft: { x: 0.9 * k, y: -0.9 * k, opacity: 1 - 0.4 * k } };
    },
  },
}));
