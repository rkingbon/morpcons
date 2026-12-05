/** @mc-source  Microwave: idle → heating → done — the window warms and heat waves pulse inside it, then the waves clear and a ding burst pops above the timer. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, polar, rect } from '../shapes.js';

const wave = (y) => `M 7 ${y} C 8.3 ${y - 1.2} 9.2 ${y + 1.2} 10 ${y} C 10.8 ${y - 1.2} 11.7 ${y + 1.2} 13 ${y}`;
const flat = (y) => `M 7 ${y} C 8.3 ${y} 9.2 ${y} 10 ${y} C 10.8 ${y} 11.7 ${y} 13 ${y}`;
const ray = (a) => {
  const [x1, y1] = polar(18.5, 6.2, 2.3, a);
  const [x2, y2] = polar(18.5, 6.2, 3.6, a);
  return { d: line(x1, y1, x2, y2), origin: [18.5, 6.2], opacity: 0, draw: 0, heating: { opacity: 0, draw: 0 }, done: { opacity: 1, draw: 1 } };
};
const heat = (y) => ({ d: flat(y), opacity: 0, heating: { d: wave(y), opacity: 1 }, done: { d: flat(y), opacity: 0 } });

export default registerMorpCon(defineMorpCon({
  name: 'microwave',
  title: 'Microwave',
  category: 'household',
  tier: 'paid',
  tags: ['microwave', 'heat', 'kitchen', 'appliance', 'reheat'],
  states: ['idle', 'heating', 'done'],
  duration: 520,
  revert: { done: 1600 },
  parts: {
    body: { d: rect(2.5, 6, 19, 13.5, 2.5) },
    window: { d: rect(5, 9, 10, 7.5, 1.5), heating: { fill: 0.15 }, done: { fill: 0 } },
    divider: { d: line(17, 6, 17, 19.5) },
    b1: { d: circle(19.2, 10, 0.5), origin: [19.2, 10], fill: 1 },
    b2: { d: circle(19.2, 13, 0.5), origin: [19.2, 13], fill: 1, heating: { fill: 1 }, done: { fill: 1 } },
    w0: heat(11.2),
    w1: heat(14.3),
    r0: ray(-135),
    r1: ray(-90),
    r2: ray(-45),
  },
  loops: {
    heating: (t) => ({
      w0: { opacity: 0.7 + 0.3 * Math.sin(t / 220) },
      w1: { opacity: 0.7 + 0.3 * Math.sin(t / 220 + 1.6) },
    }),
  },
  transitions: {
    'idle>heating': { window: { span: 0.6 }, w0: { delay: 0.2, span: 0.7, ease: 'out' }, w1: { delay: 0.3, span: 0.7, ease: 'out' } },
    'heating>done': {
      w0: { span: 0.45 }, w1: { span: 0.45 }, window: { span: 0.5 },
      r0: { delay: 0.35, span: 0.5, ease: 'out', pop: 0.2 },
      r1: { delay: 0.4, span: 0.5, ease: 'out', pop: 0.2 },
      r2: { delay: 0.45, span: 0.5, ease: 'out', pop: 0.2 },
      b2: { delay: 0.35, span: 0.4, pop: 0.6 },
    },
    'done>idle': { r0: { span: 0.5 }, r1: { span: 0.5 }, r2: { span: 0.5 } },
  },
}));
