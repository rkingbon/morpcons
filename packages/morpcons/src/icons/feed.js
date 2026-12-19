/** @mc-source  Feed: idle ↔ refreshed — the post cards scroll down out of the way and a new post with a filled avatar drops in on top. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, rect } from '../shapes.js';

const card = (y) => rect(3, y, 18, 8, 2) + ' ' + line(11, y + 4, 17, y + 4);
const av = (y) => circle(7.2, y + 4, 1.6);

export default registerMorpCon(defineMorpCon({
  name: 'feed',
  title: 'Feed',
  category: 'community',
  tier: 'paid',
  tags: ['feed', 'timeline', 'posts', 'news feed', 'stream', 'social'],
  states: ['idle', 'refreshed'],
  duration: 700,
  parts: {
    newCard: { d: card(3), y: -8, opacity: 0, refreshed: { y: 0, opacity: 1 } },
    newAv: { d: av(3), fill: 1, y: -8, opacity: 0, refreshed: { y: 0, opacity: 1 } },
    aCard: { d: card(3), refreshed: { y: 10 } },
    aAv: { d: av(3), refreshed: { y: 10 } },
    bCard: { d: card(13), refreshed: { y: 6, opacity: 0 } },
    bAv: { d: av(13), refreshed: { y: 6, opacity: 0 } },
  },
  timing: {
    aCard: { span: 0.55 }, aAv: { span: 0.55 }, bCard: { span: 0.45 }, bAv: { span: 0.45 },
    newCard: { delay: 0.35, span: 0.65, ease: 'outBack' }, newAv: { delay: 0.35, span: 0.65, ease: 'outBack' },
  },
  transitions: {
    'refreshed>idle': {
      newCard: { delay: 0, span: 0.4, ease: 'in' }, newAv: { delay: 0, span: 0.4, ease: 'in' },
      aCard: { delay: 0.3, span: 0.7 }, aAv: { delay: 0.3, span: 0.7 }, bCard: { delay: 0.4, span: 0.6 }, bAv: { delay: 0.4, span: 0.6 },
    },
  },
}));
