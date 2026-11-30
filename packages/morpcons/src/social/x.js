/** @mc-source  X logo with an animated active state. */
// SVG path from Simple Icons 11.15.0 (CC0). The logo is a trademark of its owner.
import { defineMorpCon, registerMorpCon } from '../core.js';

export default registerMorpCon(defineMorpCon({
  name: 'x',
  title: 'X',
  category: 'social',
  tier: 'free',
  tags: ['social media', 'brand', 'twitter', 'microblogging'],
  states: ['idle', 'active'],
  duration: 360,
  parts: {
    logo: {
      d: 'M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z',
      fill: 1,
      scale: 0.78,
      active: { scale: 0.9, y: -0.5 },
    },
  },
  transitions: {
    'idle>active': { logo: { pop: 0.08 } },
  },
}));
