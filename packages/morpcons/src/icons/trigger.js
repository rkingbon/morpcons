/** @mc-source  Trigger: idle ↔ fired — the bolt fills and jolts forward while a ring bursts out of the circle edge. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, polygon } from '../shapes.js';

const bolt = polygon([13, 6], [8, 13], [11.5, 13], [11, 18], [16, 11], [12.5, 11]);

export default registerMorpCon(defineMorpCon({
  name: 'trigger',
  title: 'Trigger',
  category: 'ai',
  tier: 'paid',
  tags: ['trigger', 'event', 'fire', 'start', 'automation', 'webhook'],
  states: ['idle', 'fired'],
  duration: 560,
  parts: {
    ring: { d: circle(12, 12, 8.5) },
    burst: { d: circle(12, 12, 8.5), opacity: 0, fired: { d: circle(12, 12, 10.5) } },
    bolt: { d: bolt, origin: [12, 12], fired: { fill: 1 } },
  },
  transitions: {
    'idle>fired': {
      bolt: { span: 0.5, pop: 0.25, hop: 2, ease: 'out' },
      ring: { delay: 0.1, span: 0.5, pop: 0.06 },
      burst: { delay: 0.15, span: 0.85, flash: 1, ease: 'out' },
    },
    'fired>idle': { bolt: { span: 0.6 } },
  },
}));
