/** @mc-source  Emergency Call: idle ↔ calling — the handset shakes while ring arcs pulse around the medical cross. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, line } from '../shapes.js';

const handset =
  'M 22 16.92 L 22 19.92 A 2 2 0 0 1 19.82 21.92 A 19.79 19.79 0 0 1 11.19 18.85 A 19.5 19.5 0 0 1 5.19 12.85 A 19.79 19.79 0 0 1 2.12 4.18 A 2 2 0 0 1 4.11 2 L 7.11 2 A 2 2 0 0 1 9.11 3.72 A 12.84 12.84 0 0 0 9.81 6.53 A 2 2 0 0 1 9.36 8.64 L 8.09 9.91 A 16 16 0 0 0 14.09 15.91 L 15.36 14.64 A 2 2 0 0 1 17.47 14.19 A 12.84 12.84 0 0 0 20.28 14.89 A 2 2 0 0 1 22 16.92 Z';

export default registerMorpCon(defineMorpCon({
  name: 'emergency-call',
  title: 'Emergency Call',
  category: 'health',
  tier: 'paid',
  tags: ['emergency', 'call', '911', 'sos', 'ambulance'],
  states: ['idle', 'calling'],
  duration: 520,
  parts: {
    handset: { d: handset },
    crossV: { d: line(14.5, 7.5, 14.5, 11.5), origin: [14.5, 9.5], calling: { scale: 1.1 } },
    crossH: { d: line(12.5, 9.5, 16.5, 9.5), origin: [14.5, 9.5], calling: { scale: 1.1 } },
    near: { d: arc(14.5, 9.5, 5, -85, -15), opacity: 0, draw: 0, calling: { opacity: 1, draw: 1 } },
    far: { d: arc(14.5, 9.5, 7.5, -85, -15), opacity: 0, draw: 0, calling: { opacity: 1, draw: 1 } },
  },
  loops: {
    calling: (t) => {
      const p = t % 1300;
      const buzz = p < 520 ? 8 * Math.sin(p / 26) * Math.sin((p / 520) * Math.PI) : 0;
      return {
        handset: { rotate: buzz },
        near: { opacity: 0.55 + 0.45 * Math.cos(t / 210) },
        far: { opacity: 0.55 + 0.45 * Math.cos(t / 210 - 1.1) },
      };
    },
  },
  transitions: {
    'idle>calling': {
      handset: { wiggle: 12 },
      near: { delay: 0.2, span: 0.5, ease: 'out' },
      far: { delay: 0.4, span: 0.6, ease: 'out' },
      crossV: { span: 0.5, ease: 'outBack' }, crossH: { span: 0.5, ease: 'outBack' },
    },
    'calling>idle': { far: { span: 0.3 }, near: { span: 0.3 }, crossV: { delay: 0.1, span: 0.5 }, crossH: { delay: 0.1, span: 0.5 } },
  },
}));
