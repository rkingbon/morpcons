/** @mc-source  Live: idle ↔ live — the dot fills and the broadcast arcs pulse outward. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, circle } from '../shapes.js';

const w = (t, phase) => 0.5 - 0.5 * Math.cos((t / 1200 - phase) * Math.PI * 2);

export default registerMorpCon(defineMorpCon({
  name: 'live',
  title: 'Live',
  category: 'status',
  tier: 'paid',
  tags: ['live', 'broadcast', 'streaming', 'on air', 'radio', 'signal', 'podcast', 'idle'],
  states: ['idle', 'live'],
  duration: 480,
  parts: {
    dot: { d: circle(12, 12, 2), live: { fill: 1, d: circle(12, 12, 2.2) } },
    inR: { d: arc(12, 12, 5, -45, 45) },
    inL: { d: arc(12, 12, 5, 135, 225) },
    outR: { d: arc(12, 12, 9, -40, 40) },
    outL: { d: arc(12, 12, 9, 140, 220) },
  },
  loops: {
    live: (t) => {
      const a = 1 - 0.65 * w(t, 0), b = 1 - 0.65 * w(t, 0.25);
      return { inR: { opacity: a }, inL: { opacity: a }, outR: { opacity: b }, outL: { opacity: b }, dot: { scale: 1 + 0.06 * Math.sin((t / 1200) * Math.PI * 2) } };
    },
  },
  transitions: {
    'idle>live': {
      dot: { span: 0.5, pop: 0.3, ease: 'out' },
      inR: { delay: 0.2, span: 0.5, pop: 0.12 }, inL: { delay: 0.2, span: 0.5, pop: 0.12 },
      outR: { delay: 0.35, span: 0.55, pop: 0.08 }, outL: { delay: 0.35, span: 0.55, pop: 0.08 },
    },
  },
}));
