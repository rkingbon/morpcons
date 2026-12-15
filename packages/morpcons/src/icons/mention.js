/** @mc-source  Mention: idle ↔ mentioned — the @ spins a full turn and its inner ring fills like a badge. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'mention',
  title: 'Mention',
  category: 'messaging',
  tier: 'free',
  tags: ['mention', 'at', 'tag', 'ping', 'notify', 'reply'],
  states: ['idle', 'mentioned'],
  duration: 620,
  parts: {
    ring: { d: circle(12, 12, 4), mentioned: { fill: 1 } },
    tail: { d: 'M 16 8 L 16 13 A 3 3 0 0 0 22 13 L 22 12 A 10 10 0 1 0 18 20', mentioned: { rotate: 360 } },
  },
  transitions: {
    'idle>mentioned': { tail: { span: 0.85, ease: 'inOut' }, ring: { delay: 0.5, span: 0.5, ease: 'out', pop: 0.2 } },
    'mentioned>idle': { ring: { span: 0.4 }, tail: { delay: 0.15, span: 0.85, ease: 'inOut' } },
  },
}));
