/** @mc-source  Telehealth: idle ↔ connected — a medical cross appears on the screen and signal waves pulse out above it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, line, rect } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'telehealth',
  title: 'Telehealth',
  category: 'health',
  tier: 'paid',
  tags: ['telehealth', 'telemedicine', 'video', 'virtual', 'consult'],
  states: ['idle', 'connected'],
  duration: 560,
  parts: {
    screen: { d: rect(3, 9, 18, 9.5, 2) },
    crossV: { d: line(12, 12, 12, 15.6), origin: [12, 13.75], scale: 0, connected: { scale: 1 } },
    crossH: { d: line(10.2, 13.8, 13.8, 13.8), origin: [12, 13.8], scale: 0, connected: { scale: 1 } },
    stem: { d: line(12, 18.5, 12, 20.5) },
    base: { d: line(8.5, 20.5, 15.5, 20.5) },
    w1: { d: arc(12, 7.5, 2.5, -140, -40), opacity: 0, draw: 0, connected: { opacity: 1, draw: 1 } },
    w2: { d: arc(12, 7.5, 5.5, -140, -40), opacity: 0, draw: 0, connected: { opacity: 1, draw: 1 } },
  },
  loops: {
    connected: (t) => {
      const p = (t % 1100) / 1100;
      const a = 0.35 + 0.65 * Math.max(0, Math.cos(p * Math.PI * 2));
      const b = 0.35 + 0.65 * Math.max(0, Math.cos((p - 0.2) * Math.PI * 2));
      return { w1: { opacity: a }, w2: { opacity: b } };
    },
  },
  transitions: {
    'idle>connected': {
      crossV: { span: 0.55, ease: 'outBack', pop: 0.12 }, crossH: { span: 0.55, ease: 'outBack' },
      w1: { delay: 0.5, span: 0.4, ease: 'out' },
      w2: { delay: 0.65, span: 0.35, ease: 'out' },
    },
    'connected>idle': { w2: { span: 0.3 }, w1: { delay: 0.05, span: 0.3 }, crossV: { delay: 0.2, span: 0.6 }, crossH: { delay: 0.2, span: 0.6 } },
  },
}));
