/** @mc-source  Fuel Pump: idle ↔ fueling — the gauge window fills and a drop falls from the hose nozzle. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, line, rect } from '../shapes.js';

const drop = (y) => blob([[18.5, y, 0], [19.6, y + 2.2], [18.5, y + 3.2], [17.4, y + 2.2]]);

export default registerMorpCon(defineMorpCon({
  name: 'fuel-pump',
  title: 'Fuel Pump',
  category: 'vehicles',
  tier: 'free',
  tags: ['fuel', 'gas', 'petrol', 'station', 'pump'],
  states: ['idle', 'fueling'],
  duration: 560,
  parts: {
    base: { d: line(3, 21, 15, 21) },
    body: { d: 'M 4.5 21 L 4.5 5 C 4.5 3.9 5.4 3 6.5 3 L 11.5 3 C 12.6 3 13.5 3.9 13.5 5 L 13.5 21' },
    window: { d: rect(7, 6, 4, 4, 0.8), origin: [9, 8], fueling: { fill: 1 } },
    hose: { d: 'M 13.5 12 L 15 12 C 15.8 12 16.5 12.7 16.5 13.5 L 16.5 16.5 C 16.5 17.6 17.4 18.5 18.5 18.5 C 19.6 18.5 20.5 17.6 20.5 16.5 L 20.5 8.5 L 18 5.5' },
    drop: { d: drop(7.5), fill: 1, opacity: 0, scale: 0.3, origin: [18.5, 8], fueling: { opacity: 1, scale: 1 } },
  },
  loops: {
    fueling: (t) => {
      const p = (t / 800) % 1;
      return { drop: { y: p * 3, opacity: p < 0.7 ? 1 : 1 - (p - 0.7) / 0.3 } };
    },
  },
  transitions: {
    'idle>fueling': { window: { span: 0.5, pop: 0.2 }, drop: { delay: 0.4, span: 0.6, ease: 'outBack' } },
    'fueling>idle': { drop: { span: 0.35 }, window: { delay: 0.25, span: 0.75 } },
  },
}));
