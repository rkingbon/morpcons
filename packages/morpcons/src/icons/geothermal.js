/** @mc-source  Geothermal: idle ↔ venting — heat rises from the deep layer up the well pipe and steam puffs out the top. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { poly } from '../shapes.js';

const HEAT = 'M 12 18 C 11.2 17 12.8 16 12 15 C 11.2 14 12.8 13 12 12';
const CLOUD = 'M 9.5 7.5 C 7.5 7.5 7.3 4.8 9.4 4.7 C 9.9 2.6 13.3 2.3 14 4.3 C 16.3 4.1 16.7 7.5 14.5 7.5';

export default registerMorpCon(defineMorpCon({
  name: 'geothermal',
  title: 'Geothermal',
  category: 'ecology',
  tier: 'paid',
  tags: ['geothermal', 'heat', 'earth', 'energy', 'renewable'],
  states: ['idle', 'venting'],
  duration: 800,
  parts: {
    surface: { d: 'M 2 13 L 9.5 13 M 14.5 13 L 22 13' },
    deep: { d: 'M 2 21 Q 4.5 19.5 7 21 T 12 21 T 17 21 T 22 21' },
    pipe: { d: poly([9.5, 19], [9.5, 9]) + ' ' + poly([14.5, 9], [14.5, 19]) },
    heat: { d: HEAT, opacity: 0, y: 2, venting: { opacity: 1, y: 0 } },
    cloud: { d: CLOUD, origin: [12, 8], opacity: 0, scale: 0.2, y: 1, venting: { opacity: 1, scale: 1, y: 0 } },
  },
  loops: {
    venting: (t) => {
      const s = Math.sin(t / 380);
      return { heat: { y: -0.6 * (s + 1), opacity: 0.7 + 0.3 * s }, cloud: { scale: 1 + 0.06 * Math.sin(t / 500) } };
    },
  },
  transitions: {
    'idle>venting': { heat: { span: 0.55, ease: 'out' }, cloud: { delay: 0.4, span: 0.6, ease: 'outBack' } },
    'venting>idle': { cloud: { span: 0.45 }, heat: { delay: 0.15, span: 0.5 } },
  },
}));
