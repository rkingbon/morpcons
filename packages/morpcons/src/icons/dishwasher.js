/** @mc-source  Dishwasher: idle ↔ running — bubbles float up behind the door window and the progress dot slides along the control strip. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, rect } from '../shapes.js';

const bubble = (x, y, r) => ({ d: circle(x, y, r), origin: [x, y], opacity: 0, scale: 0.3, running: { opacity: 1, scale: 1 } });

export default registerMorpCon(defineMorpCon({
  name: 'dishwasher',
  title: 'Dishwasher',
  category: 'household',
  tier: 'paid',
  tags: ['dishwasher', 'dishes', 'kitchen', 'clean', 'appliance'],
  states: ['idle', 'running'],
  duration: 560,
  parts: {
    body: { d: rect(3, 3, 18, 18, 2.5) },
    strip: { d: line(3, 7.5, 21, 7.5) },
    track: { d: line(9, 5.2, 17, 5.2), opacity: 0.3 },
    dot: { d: circle(7, 5.2, 0.6), origin: [7, 5.2], fill: 1, running: { x: 4 } },
    window: { d: rect(6.5, 10.5, 11, 8, 1.5) },
    b0: bubble(9.8, 15.6, 1.1),
    b1: bubble(13.8, 14.6, 0.8),
    b2: bubble(11.8, 12.7, 0.5),
  },
  loops: {
    running: (t) => {
      const ph = (o) => ((t / 1400 + o) % 1);
      const bub = (o) => ({ y: -1.2 * ph(o), opacity: Math.min(1, (1 - ph(o)) * 3) });
      return { b0: bub(0), b1: bub(0.33), b2: bub(0.66), dot: { x: 6 * ((t / 4000) % 1) } };
    },
  },
  transitions: {
    'idle>running': {
      dot: { span: 0.5 },
      b0: { delay: 0.2, span: 0.5, ease: 'outBack' },
      b1: { delay: 0.32, span: 0.5, ease: 'outBack' },
      b2: { delay: 0.44, span: 0.5, ease: 'outBack' },
    },
    'running>idle': { b0: { span: 0.4 }, b1: { span: 0.4 }, b2: { span: 0.4 }, dot: { delay: 0.3, span: 0.7 } },
  },
}));
