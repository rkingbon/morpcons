/** @mc-source  Gauge: low → mid → high — the needle sweeps across the half dial and the filled arc follows it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, circle, line } from '../shapes.js';

const CY = 16.5;
const dial = arc(12, CY, 9, 180, 360);
const at = (p) => ({ track: { opacity: 0.3 }, level: { draw: p }, needle: { rotate: 180 * p - 90 } });

const low = at(0.2);
const mid = at(0.5);
const high = at(0.85);

export default registerMorpCon(defineMorpCon({
  name: 'gauge',
  title: 'Gauge',
  category: 'data-visuals',
  tier: 'free',
  tags: ['gauge', 'meter', 'speedometer', 'performance', 'dial'],
  states: ['low', 'mid', 'high'],
  duration: 560,
  parts: {
    track: { d: dial, opacity: 0.3 },
    level: { d: dial, draw: low.level.draw, mid: mid.level, high: high.level },
    needle: { d: line(12, CY, 12, CY - 5.5), origin: [12, CY], rotate: low.needle.rotate, mid: mid.needle, high: high.needle },
    hub: { d: circle(12, CY, 1), fill: 1 },
  },
  timing: {
    needle: { ease: 'spring' },
    level: { ease: 'out' },
  },
}));
