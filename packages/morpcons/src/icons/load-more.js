/** @mc-source  Load More: idle → loading — the three dots hop in turn and drop toward the chevron. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, poly } from '../shapes.js';

const DOTS = [7, 12, 17];
const dots = {};
DOTS.forEach((x, i) => {
  dots[`dot${i}`] = { d: circle(x, 7, 1), fill: 1, origin: [x, 7] };
});

export default registerMorpCon(defineMorpCon({
  name: 'load-more',
  title: 'Load More',
  category: 'pointers',
  tier: 'paid',
  tags: ['load more', 'show more', 'more', 'infinite scroll', 'expand', 'next page'],
  states: ['idle', 'loading'],
  duration: 480,
  parts: {
    ...dots,
    chevron: { d: poly([6, 13], [12, 19], [18, 13]) },
  },
  loops: {
    // each dot hops up, then drops down toward the chevron, one after another
    loading: (t) => {
      const out = {};
      DOTS.forEach((_, i) => {
        const p = ((t / 1200 - i * 0.16) % 1 + 1) % 1;
                // hop up (0–0.4), then dip down toward the chevron (0.4–0.65), then rest
        const y = p < 0.4 ? -Math.sin((p / 0.4) * Math.PI) * 1.8 : p < 0.65 ? Math.sin(((p - 0.4) / 0.25) * Math.PI) * 2.5 : 0;
        out[`dot${i}`] = { y, opacity: p > 0.4 && p < 0.65 ? 1 - Math.sin(((p - 0.4) / 0.25) * Math.PI) * 0.5 : 1 };
      });
      const c = Math.max(0, Math.sin(((t / 1200) % 1) * Math.PI * 2 - 1.2));
      out.chevron = { y: c * 0.8 };
      return out;
    },
  },
  transitions: {
    'idle>loading': {
      dot0: { span: 0.6, hop: 1.5 },
      dot1: { delay: 0.2, span: 0.6, hop: 1.5 },
      dot2: { delay: 0.4, span: 0.6, hop: 1.5 },
    },
  },
}));
