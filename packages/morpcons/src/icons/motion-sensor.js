/** @mc-source  Motion Sensor: idle ↔ triggered — a walking figure steps in below the ceiling dome and its smooth sensing arcs turn jagged. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, poly, polar } from '../shapes.js';

const C = [12, 3];
const wave = (r, jag) => poly(...Array.from({ length: 7 }, (_, i) => polar(C[0], C[1], r + (i % 2 ? jag : -jag), 45 + (i * 90) / 6)));
const walker = { opacity: 0, x: -8, triggered: { opacity: 1, x: 0 } };

export default registerMorpCon(defineMorpCon({
  name: 'motion-sensor',
  title: 'Motion Sensor',
  category: 'privacy',
  tier: 'paid',
  tags: ['motion sensor', 'pir', 'intrusion', 'detector', 'alarm', 'security'],
  states: ['idle', 'triggered'],
  duration: 680,
  parts: {
    dome: { d: 'M 8.5 3 A 3.5 3.5 0 0 0 15.5 3 Z' },
    w1: { d: wave(6.2, 0), triggered: { d: wave(6.2, 0.7) } },
    w2: { d: wave(9.2, 0), opacity: 0.55, triggered: { d: wave(9.2, 0.7), opacity: 1 } },
    head: { d: circle(17.4, 15.2, 1.5), ...walker },
    figure: { d: 'M 16.9 17.4 L 16.1 19.4 L 14.2 21.5 M 16.1 19.4 L 17.9 21.5 M 14.6 18.9 L 16.7 17.8 L 18.6 18.9', ...walker },
  },
  transitions: {
    'idle>triggered': {
      head: { span: 0.6, ease: 'out' }, figure: { span: 0.6, ease: 'out' },
      w1: { delay: 0.45, span: 0.45, ease: 'outBack' }, w2: { delay: 0.5, span: 0.45, ease: 'outBack' },
    },
    'triggered>idle': { w1: { span: 0.45 }, w2: { span: 0.45 }, head: { delay: 0.3, span: 0.7, ease: 'in' }, figure: { delay: 0.3, span: 0.7, ease: 'in' } },
  },
  loops: {
    triggered: (t) => ({ w1: { opacity: 0.75 + 0.25 * Math.sin(t / 90) }, w2: { opacity: 0.75 + 0.25 * Math.sin(t / 90 - 1.5) } }),
  },
}));
