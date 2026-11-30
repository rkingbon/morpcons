/** @mc-source  Repost → Reposted — the loop of arrows spins half a turn onto itself with a pop. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { poly } from '../shapes.js';

// Point-symmetric around (12, 12): half a turn lands on the same drawing.
export default registerMorpCon(defineMorpCon({
  name: 'repost',
  title: 'Repost',
  category: 'community',
  tier: 'paid',
  tags: ['repost', 'retweet', 'share', 'boost', 'reblog', 'repeat', 'reposted', 'social'],
  states: ['idle', 'reposted'],
  duration: 620,
  parts: {
    loopA: { d: 'M 13 18 L 7 18 A 2 2 0 0 1 5 16 L 5 6', reposted: { rotate: 180 } },
    headA: { d: poly([2, 9], [5, 6], [8, 9]), reposted: { rotate: 180, d: poly([1.5, 9.5], [5, 6], [8.5, 9.5]) } },
    loopB: { d: 'M 11 6 L 17 6 A 2 2 0 0 1 19 8 L 19 18', reposted: { rotate: 180 } },
    headB: { d: poly([22, 15], [19, 18], [16, 15]), reposted: { rotate: 180, d: poly([22.5, 14.5], [19, 18], [15.5, 14.5]) } },
  },
  timing: {
    loopA: { ease: 'inOut', pop: 0.12 },
    headA: { ease: 'inOut', pop: 0.12 },
    loopB: { ease: 'inOut', pop: 0.12 },
    headB: { ease: 'inOut', pop: 0.12 },
  },
  transitions: {
    'reposted>idle': {
      loopA: { ease: 'inOut', span: 0.8 },
      headA: { ease: 'inOut', span: 0.8 },
      loopB: { ease: 'inOut', span: 0.8 },
      headB: { ease: 'inOut', span: 0.8 },
    },
  },
}));
