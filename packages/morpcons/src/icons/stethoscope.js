/** @mc-source  Stethoscope: idle ↔ listening — the chest piece swings up on its tube and heartbeat waves pulse from it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, blob, circle, line } from '../shapes.js';

const tube = (pts) => blob(pts, { closed: false });

export default registerMorpCon(defineMorpCon({
  name: 'stethoscope',
  title: 'Stethoscope',
  category: 'health',
  tier: 'free',
  tags: ['stethoscope', 'doctor', 'checkup', 'exam', 'medical'],
  states: ['idle', 'listening'],
  duration: 600,
  parts: {
    ears: { d: 'M 4 3 L 4 7.5 A 4 4 0 0 0 12 7.5 L 12 3' },
    tipL: { d: line(3, 3, 5, 3) },
    tipR: { d: line(11, 3, 13, 3) },
    tube: {
      d: tube([[8, 11.5], [8.6, 16.8], [12.4, 20.2], [16.6, 18.8], [17.4, 17.2]]),
      listening: { d: tube([[8, 11.5], [8.4, 17], [12, 19.6], [15.6, 16], [16, 12]]) },
    },
    piece: { d: circle(18, 15.2, 2), listening: { d: circle(16, 10, 2) } },
    w1: { d: arc(16, 10, 4.5, -45, 45), opacity: 0, draw: 0, listening: { opacity: 1, draw: 1 } },
    w2: { d: arc(16, 10, 7, -40, 40), opacity: 0, draw: 0, listening: { opacity: 1, draw: 1 } },
  },
  loops: {
    listening: (t) => {
      const p = (t % 900) / 900;
      const a = 0.35 + 0.65 * Math.max(0, Math.cos(p * Math.PI * 2));
      const b = 0.35 + 0.65 * Math.max(0, Math.cos((p - 0.18) * Math.PI * 2));
      return { w1: { opacity: a }, w2: { opacity: b } };
    },
  },
  timing: { tube: { ease: 'outBack' }, piece: { ease: 'outBack' } },
  transitions: {
    'idle>listening': {
      tube: { span: 0.65 },
      piece: { span: 0.65 },
      w1: { delay: 0.55, span: 0.4, ease: 'out' },
      w2: { delay: 0.65, span: 0.35, ease: 'out' },
    },
    'listening>idle': { w1: { span: 0.3 }, w2: { span: 0.3 }, tube: { delay: 0.2, span: 0.8, ease: 'inOut' }, piece: { delay: 0.2, span: 0.8, ease: 'inOut' } },
  },
}));
