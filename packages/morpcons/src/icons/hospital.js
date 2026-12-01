/** @mc-source  Hospital: idle ↔ emergency — the beacon on the roof lights and flashes, the cross pulses. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'hospital',
  title: 'Hospital',
  category: 'health',
  tier: 'free',
  tags: ['hospital', 'clinic', 'medical', 'emergency', 'care'],
  states: ['idle', 'emergency'],
  duration: 520,
  parts: {
    building: { d: 'M 4 21 L 4 10 A 2 2 0 0 1 6 8 L 18 8 A 2 2 0 0 1 20 10 L 20 21' },
    ground: { d: line(2.5, 21, 21.5, 21) },
    door: { d: 'M 10 21 L 10 18 L 14 18 L 14 21' },
    crossV: { d: line(12, 10.5, 12, 15.5), origin: [12, 13] },
    crossH: { d: line(9.5, 13, 14.5, 13), origin: [12, 13] },
    beacon: { d: 'M 10 8 L 10 6 A 2 2 0 0 1 14 6 L 14 8', origin: [12, 8], emergency: { fill: 1 } },
    rayL: { d: line(7.5, 5, 5.5, 3.5), opacity: 0, draw: 0, emergency: { opacity: 1, draw: 1 } },
    rayR: { d: line(16.5, 5, 18.5, 3.5), opacity: 0, draw: 0, emergency: { opacity: 1, draw: 1 } },
  },
  loops: {
    emergency: (t) => {
      const on = 0.5 + 0.5 * Math.cos((t / 700) * Math.PI * 2);
      const pulse = 1 + 0.08 * Math.max(0, Math.cos((t / 700) * Math.PI * 2));
      return {
        rayL: { opacity: 0.25 + 0.75 * on },
        rayR: { opacity: 0.25 + 0.75 * on },
        crossV: { scale: pulse },
        crossH: { scale: pulse },
      };
    },
  },
  transitions: {
    'idle>emergency': {
      beacon: { span: 0.5, pop: 0.25 },
      rayL: { delay: 0.35, span: 0.5, ease: 'out' },
      rayR: { delay: 0.35, span: 0.5, ease: 'out' },
    },
    'emergency>idle': { rayL: { span: 0.4 }, rayR: { span: 0.4 }, beacon: { delay: 0.25, span: 0.75 } },
  },
}));
