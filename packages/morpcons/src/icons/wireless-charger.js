/** @mc-source  Wireless Charger: idle ↔ charging — waves rise beside the phone from the pad and a bolt draws on the screen. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, poly, rect } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'wireless-charger',
  title: 'Wireless Charger',
  category: 'hardware',
  tier: 'paid',
  tags: ['wireless charging', 'qi', 'charger', 'pad', 'phone', 'battery'],
  states: ['idle', 'charging'],
  duration: 560,
  parts: {
    pad: { d: rect(3, 18, 18, 3.5, 1.75) },
    phone: { d: rect(8, 3, 8, 13, 2) },
    bolt: { d: poly([12.75, 6], [10.75, 9.75], [13.25, 9.75], [11.25, 13.5]), draw: 0, charging: { draw: 1 } },
    waveL: { d: arc(12, 12, 8, 150, 210), draw: 0, y: 2, charging: { draw: 1, y: 0 } },
    waveR: { d: arc(12, 12, 8, -30, 30), draw: 0, y: 2, charging: { draw: 1, y: 0 } },
  },
  transitions: {
    'idle>charging': {
      waveL: { span: 0.55, ease: 'out' },
      waveR: { span: 0.55, ease: 'out' },
      bolt: { delay: 0.4, span: 0.6, ease: 'out' },
      phone: { delay: 0.75, span: 0.25, pop: 0.04 },
    },
    'charging>idle': { bolt: { span: 0.4 }, waveL: { delay: 0.25, span: 0.5 }, waveR: { delay: 0.25, span: 0.5 } },
  },
  loops: {
    charging: (t) => {
      const p = (t % 1500) / 1500;
      return {
        waveL: { y: -1.5 * p, opacity: 1 - 0.6 * p },
        waveR: { y: -1.5 * p, opacity: 1 - 0.6 * p },
      };
    },
  },
}));
