/** @mc-source  Hashtag: idle ↔ trending — the # tilts forward and shrinks to the corner as an up-arrow springs from its top right. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly } from '../shapes.js';

const ARROW = { d: line(19, 11.5, 19, 2.5) + ' ' + poly([15.8, 5.7], [19, 2.5], [22.2, 5.7]), opacity: 0, y: 6, trending: { opacity: 1, y: 0 } };

export default registerMorpCon(defineMorpCon({
  name: 'hashtag',
  title: 'Hashtag',
  category: 'community',
  tier: 'free',
  tags: ['hashtag', 'topic', 'tag', 'trending', 'social', 'keyword'],
  states: ['idle', 'trending'],
  duration: 640,
  parts: {
    h1: { d: line(4, 9, 20, 9), trending: { d: line(2.5, 12, 14.5, 12) } },
    h2: { d: line(4, 15, 20, 15), trending: { d: line(2, 17, 14, 17) } },
    v1: { d: line(10, 3, 8, 21), trending: { d: line(8.3, 8, 4.8, 21.5) } },
    v2: { d: line(16, 3, 14, 21), trending: { d: line(13.3, 8, 9.8, 21.5) } },
    arrow: ARROW,
  },
  timing: { arrow: { delay: 0.35, span: 0.65, ease: 'spring' } },
  transitions: {
    'trending>idle': { arrow: { delay: 0, span: 0.35, ease: 'in' }, h1: { delay: 0.2, span: 0.8 }, h2: { delay: 0.2, span: 0.8 }, v1: { delay: 0.2, span: 0.8 }, v2: { delay: 0.2, span: 0.8 } },
  },
}));
