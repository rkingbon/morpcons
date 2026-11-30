/** @mc-source  YouTube logo with an animated active state. */
// SVG path from Simple Icons 11.15.0 (CC0). The logo is a trademark of its owner.
import { defineMorpCon, registerMorpCon } from '../core.js';

export default registerMorpCon(defineMorpCon({
  name: 'youtube',
  title: 'YouTube',
  category: 'social',
  tier: 'free',
  tags: ['social media', 'brand', 'video', 'streaming', 'shorts'],
  states: ['idle', 'active'],
  duration: 360,
  parts: {
    logo: {
      d: 'M23.498 6.186a 3.016 3.016 0 0 0 -2.122 -2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A 3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a 3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a 3.015 3.015 0 0 0 2.122 -2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z',
      fill: 1,
      scale: 0.78,
      active: { scale: 0.9, y: -0.5 },
    },
  },
  transitions: {
    'idle>active': { logo: { pop: 0.08 } },
  },
}));
