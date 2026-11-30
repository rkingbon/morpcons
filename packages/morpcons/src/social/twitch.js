/** @mc-source  Twitch logo with an animated active state. */
// SVG path from Simple Icons 11.15.0 (CC0). The logo is a trademark of its owner.
import { defineMorpCon, registerMorpCon } from '../core.js';

export default registerMorpCon(defineMorpCon({
  name: 'twitch',
  title: 'Twitch',
  category: 'social',
  tier: 'free',
  tags: ['social media', 'brand', 'streaming', 'gaming'],
  states: ['idle', 'active'],
  duration: 360,
  parts: {
    logo: {
      d: 'M11.571 4.714h1.715v5.143H11.57zm4.715 0H18v5.143h-1.714zM6 0L1.714 4.286v15.428h5.143V24l4.286-4.286h3.428L22.286 12V0zm14.571 11.143l-3.428 3.428h-3.429l-3 3v-3H6.857V1.714h13.714Z',
      fill: 1,
      scale: 0.78,
      active: { scale: 0.9, y: -0.5 },
    },
  },
  transitions: {
    'idle>active': { logo: { pop: 0.08 } },
  },
}));
