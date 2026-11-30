/** @mc-source  Facebook logo with an animated active state. */
// SVG path from Simple Icons 11.15.0 (CC0). The logo is a trademark of its owner.
import { defineMorpCon, registerMorpCon } from '../core.js';

export default registerMorpCon(defineMorpCon({
  name: 'facebook',
  title: 'Facebook',
  category: 'social',
  tier: 'free',
  tags: ['social media', 'brand', 'fb', 'network'],
  states: ['idle', 'active'],
  duration: 360,
  parts: {
    logo: {
      d: 'M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a 8.68 8.68 0 0 1 1.141 .195v3.325a 8.623 8.623 0 0 0 -.653 -.036 26.805 26.805 0 0 0 -.733 -.009c-.707 0-1.259.096-1.675.309a 1.686 1.686 0 0 0 -.679 .622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z',
      fill: 1,
      scale: 0.78,
      active: { scale: 0.9, y: -0.5 },
    },
  },
  transitions: {
    'idle>active': { logo: { pop: 0.08 } },
  },
}));
