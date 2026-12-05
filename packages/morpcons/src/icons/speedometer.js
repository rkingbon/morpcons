/** @mc-source  Speedometer: slow ↔ fast — the needle swings across the dial to the high end with an overshoot and a quiver. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, circle, line, polar } from '../shapes.js';

const O = [12, 13];
const tick = (a) => { const [x1, y1] = polar(12, 13, 9, a); const [x2, y2] = polar(12, 13, 6.5, a); return line(x1, y1, x2, y2); };

export default registerMorpCon(defineMorpCon({
  name: 'speedometer',
  title: 'Speedometer',
  category: 'vehicles',
  tier: 'paid',
  tags: ['speedometer', 'speed', 'dashboard', 'gauge', 'velocity'],
  states: ['slow', 'fast'],
  duration: 600,
  parts: {
    dial: { d: arc(12, 13, 9, 135, 405) },
    t1: { d: tick(205) },
    t2: { d: tick(270) },
    t3: { d: tick(335) },
    needle: { d: line(12, 13, 12, 6.5), origin: O, rotate: -100, fast: { rotate: 70 } },
    hub: { d: circle(12, 13, 1.3), fill: 1 },
  },
  loops: { fast: (t) => ({ needle: { rotate: 1.5 * Math.sin(t / 60) } }) },
  transitions: {
    'slow>fast': { needle: { ease: 'outBack' } },
    'fast>slow': { needle: { ease: 'inOut' } },
  },
}));
