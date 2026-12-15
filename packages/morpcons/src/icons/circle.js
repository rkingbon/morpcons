/** @mc-source  Circle: outline ↔ filled — a trace draws round the ring from the top and the centre fills with a soft pop. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle } from '../shapes.js';

const RING = circle(12, 12, 9);

export default registerMorpCon(defineMorpCon({
  name: 'circle',
  title: 'Circle',
  category: 'geometry',
  tier: 'free',
  tags: ['circle', 'round', 'shape', 'ring', 'dot'],
  states: ['outline', 'filled'],
  duration: 620,
  parts: {
    ring: { d: RING, origin: [12, 12] },
    // starts at 9 o'clock; rotated 90° so the trace begins at the top
    trace: { d: RING, origin: [12, 12], rotate: 90, draw: 0, opacity: 0, filled: { draw: 1, opacity: 1 } },
    core: { d: circle(12, 12, 9), origin: [12, 12], fill: 1, opacity: 0, scale: 0.2, filled: { opacity: 1, scale: 1 } },
  },
  timing: {
    ring: { span: 0.9, pop: 0.06 },
    trace: { span: 0.6, ease: 'out' },
    core: { delay: 0.35, span: 0.65, ease: 'outBack' },
  },
  transitions: {
    'filled>outline': { trace: { span: 0.3 }, core: { delay: 0, span: 0.5, ease: 'inOut' } },
  },
}));
