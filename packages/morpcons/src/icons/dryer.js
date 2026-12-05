/** @mc-source  Dryer: idle ↔ tumbling — the drum's tumbler fin starts rotating and warm wave lines rise from the top vent. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, circle, line, rect } from '../shapes.js';

const D = [12, 15];
const wave = (x) => `M ${x} 4.6 C ${x - 1.1} 3.8 ${x + 1.1} 2.8 ${x} 1.9`;
const warm = (x) => ({ d: wave(x), origin: [x, 4.6], draw: 0, opacity: 0, tumbling: { draw: 1, opacity: 1 } });

export default registerMorpCon(defineMorpCon({
  name: 'dryer',
  title: 'Dryer',
  category: 'household',
  tier: 'paid',
  tags: ['dryer', 'laundry', 'tumble', 'dry', 'appliance'],
  states: ['idle', 'tumbling'],
  duration: 600,
  parts: {
    body: { d: rect(3.5, 6.5, 17, 15, 2.5) },
    strip: { d: line(3.5, 10, 20.5, 10) },
    k1: { d: circle(7, 8.3, 0.4), fill: 1 },
    drum: { d: circle(12, 15.8, 3.7) },
    fin: { d: arc(12, 15.8, 1.6, 150, 300), origin: [12, 15.8], tumbling: { rotate: 120 } },
    w0: warm(10),
    w1: warm(14),
  },
  loops: {
    tumbling: (t) => ({
      fin: { rotate: t * 0.3 },
      w0: { y: -0.4 * Math.sin(t / 300), opacity: 0.75 + 0.25 * Math.cos(t / 300) },
      w1: { y: -0.4 * Math.sin(t / 300 + 1.5), opacity: 0.75 + 0.25 * Math.cos(t / 300 + 1.5) },
    }),
  },
  transitions: {
    'idle>tumbling': { fin: { ease: 'in' }, w0: { delay: 0.3, span: 0.6, ease: 'out' }, w1: { delay: 0.4, span: 0.6, ease: 'out' } },
    'tumbling>idle': { w0: { span: 0.45 }, w1: { span: 0.45 }, fin: { ease: 'out' } },
  },
}));
