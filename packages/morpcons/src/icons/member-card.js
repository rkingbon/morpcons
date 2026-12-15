/** @mc-source  Membership Card: basic ↔ pro — the plain stripe shortens to make room for a star that pops in, and a shine sweeps across the card. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, polar, polygon, rect } from '../shapes.js';

const S = [16.5, 13];
const star = polygon(...Array.from({ length: 10 }, (_, i) => polar(S[0], S[1], i % 2 ? 1.45 : 3.2, -90 + i * 36)));

export default registerMorpCon(defineMorpCon({
  name: 'member-card',
  title: 'Membership Card',
  category: 'identity',
  tier: 'paid',
  tags: ['membership', 'member card', 'loyalty', 'pro', 'tier', 'subscription'],
  states: ['basic', 'pro'],
  duration: 620,
  parts: {
    card: { d: rect(2.5, 5, 19, 14, 2.5) },
    title: { d: line(6, 9, 10, 9) },
    stripe: { d: line(6, 14.5, 18, 14.5), pro: { d: line(6, 14.5, 10.5, 14.5) } },
    star: { d: star, fill: 1, origin: S, scale: 0, rotate: -72, opacity: 0, pro: { scale: 1, rotate: 0, opacity: 1 } },
    // a shine sweeps across once when upgrading (invisible at both ends)
    shine: { d: line(3.5, 16.5, 6, 7.5), opacity: 0, pro: { d: line(18, 16.5, 20.5, 7.5) } },
  },
  transitions: {
    'basic>pro': {
      stripe: { span: 0.45 },
      star: { delay: 0.3, span: 0.55, ease: 'outBack', pop: 0.2 },
      shine: { delay: 0.35, span: 0.65, ease: 'inOut', flash: 0.6 },
    },
    'pro>basic': {
      star: { span: 0.4, ease: 'in' },
      stripe: { delay: 0.3, span: 0.6 },
    },
  },
}));
