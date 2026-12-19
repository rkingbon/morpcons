/** @mc-source  Nuclear Plant: idle ↔ active — a steam cloud billows up out of the curved cooling tower. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line } from '../shapes.js';

const CLOUD = 'M 6.5 8 C 4 8 3.8 5 6.3 4.8 C 6.8 2.4 10.3 1.9 11.3 4 C 13.4 3.4 15 5.2 14 6.6 C 15 7.4 14.3 8 13.2 8';

export default registerMorpCon(defineMorpCon({
  name: 'nuclear-plant',
  title: 'Nuclear Plant',
  category: 'ecology',
  tier: 'paid',
  tags: ['nuclear', 'plant', 'power', 'reactor', 'energy'],
  states: ['idle', 'active'],
  duration: 760,
  parts: {
    ground: { d: line(2, 21, 22, 21) },
    tower: { d: 'M 3 21 C 5.5 16 6.5 12.5 5 9.5 L 13 9.5 C 11.5 12.5 12.5 16 15 21' },
    dome: { d: 'M 16.5 21 L 16.5 17.5 C 16.5 14.5 21 14.5 21 17.5 L 21 21' },
    cloud: { d: CLOUD, origin: [9, 8.5], opacity: 0, scale: 0.2, y: 1.5, active: { opacity: 1, scale: 1, y: 0 } },
  },
  loops: {
    active: (t) => {
      const s = Math.sin(t / 500);
      return { cloud: { scale: 1 + 0.06 * s, y: -0.4 * (s + 1) } };
    },
  },
  timing: { cloud: { span: 0.8, ease: 'outBack' } },
  transitions: { 'active>idle': { cloud: { span: 0.5, ease: 'in' } } },
}));
