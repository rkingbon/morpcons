/** @mc-source  RSS feed off ↔ on — the slash withdraws and the signal arcs light up one after another. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, circle, line } from '../shapes.js';

const slash = line(3.5, 3.5, 20.5, 20.5);
const dim = { opacity: 0.35 };

export default registerMorpCon(defineMorpCon({
  name: 'rss',
  title: 'RSS Feed',
  category: 'communication',
  tier: 'paid',
  tags: ['rss', 'feed', 'subscribe', 'broadcast', 'podcast', 'blog', 'news', 'on', 'off'],
  states: ['off', 'on'],
  duration: 560,
  parts: {
    gap: { role: 'mask', d: slash, maskWidth: 2.6, draw: 1, on: { draw: 0 } },
    dot: { d: circle(5, 19, 1), fill: 1, origin: [5, 19], mask: 'gap', off: dim },
    near: { d: arc(4, 20, 9, -90, 0), origin: [4, 20], mask: 'gap', off: dim },
    far: { d: arc(4, 20, 16, -90, 0), origin: [4, 20], mask: 'gap', off: dim },
    slash: { d: slash, draw: 1, on: { draw: 0 } },
  },
  timing: { slash: { ease: 'out' }, gap: { ease: 'out' } },
  transitions: {
    'off>on': {
      slash: { span: 0.4 },
      gap: { span: 0.4 },
      dot: { delay: 0.25, span: 0.35, pop: 0.6 },
      near: { delay: 0.4, span: 0.35, pop: 0.08 },
      far: { delay: 0.55, span: 0.45, pop: 0.05 },
    },
    'on>off': { slash: { delay: 0.2, span: 0.8 }, gap: { delay: 0.2, span: 0.8 } },
  },
}));
