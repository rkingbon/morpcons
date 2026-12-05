/** @mc-source  Multiplayer: solo ↔ party — the player steps aside and slims down as a second player slides in behind on the right. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, circle } from '../shapes.js';

const torso = (l, r, top) => {
  const m = Math.min(3, (r - l) / 4);
  return `M ${l} 21 L ${l} 19.5 C ${l} ${top + 1.5} ${l + 1.5} ${top} ${l + m} ${top} L ${r - m} ${top} C ${r - 1.5} ${top} ${r} ${top + 1.5} ${r} 19.5 L ${r} 21`;
};
const away = { x: 4, opacity: 0, party: { x: 0, opacity: 1 } };

export default registerMorpCon(defineMorpCon({
  name: 'multiplayer',
  title: 'Multiplayer',
  category: 'games',
  tier: 'free',
  tags: ['multiplayer', 'coop', 'party', 'players', 'online'],
  states: ['solo', 'party'],
  duration: 560,
  parts: {
    head: { d: circle(12, 7.5, 4), party: { d: circle(9, 7.5, 3.6) } },
    body: { d: torso(4.5, 19.5, 14.5), party: { d: torso(2.5, 15.5, 15) } },
    headB: { d: arc(16, 7.5, 3.6, -65, 115), ...away },
    bodyB: { d: 'M 18.6 15.2 C 20.4 15.8 21.5 17.5 21.5 19.5 L 21.5 21', ...away },
  },
  transitions: {
    'solo>party': {
      head: { span: 0.6, ease: 'inOut' }, body: { span: 0.6, ease: 'inOut' },
      headB: { delay: 0.35, span: 0.65, ease: 'out' }, bodyB: { delay: 0.4, span: 0.6, ease: 'out' },
    },
    'party>solo': {
      headB: { span: 0.45, ease: 'in' }, bodyB: { span: 0.45, ease: 'in' },
      head: { delay: 0.3, span: 0.7, ease: 'outBack' }, body: { delay: 0.3, span: 0.7, ease: 'outBack' },
    },
  },
}));
