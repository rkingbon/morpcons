/** @mc-source  High Five: apart ↔ clap — two open palms tilt in from the wrists to meet at the fingertips and impact lines flash above them. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, polar } from '../shapes.js';

const f = (n) => Math.round(n * 100) / 100;
// Upright left open mitten palm (wide, short) with a small thumb lobe on the outer side and a cuff line;
// the right hand is its mirror.
const palm = (mx) => {
  const X = (x) => f(mx ? 24 - x : x);
  const sw = mx ? 1 : 0;
  return `M ${X(9.6)} 18 L ${X(9.6)} 9.6 A 3.1 3.1 0 0 ${sw} ${X(3.4)} 9.6 L ${X(3.4)} 13.4 L ${X(2.5)} 12.6 ` +
    `A 0.9 0.9 0 0 ${sw} ${X(1.4)} 13.9 L ${X(3.4)} 16.6 L ${X(3.4)} 18 Z M ${X(3.4)} 21 L ${X(9.6)} 21`;
};
const rays = [-150, -90, -30].map((a) => line(...polar(12, 4.6, 1.6, a), ...polar(12, 4.6, 3.2, a))).join(' ');

export default registerMorpCon(defineMorpCon({
  name: 'high-five',
  title: 'High Five',
  category: 'people',
  tier: 'paid',
  tags: ['high five', 'celebrate', 'teamwork', 'congrats', 'cheers', 'success'],
  states: ['apart', 'clap'],
  duration: 620,
  parts: {
    left: { d: palm(false), origin: [6.5, 21], rotate: -4, clap: { rotate: 10 } },
    right: { d: palm(true), origin: [17.5, 21], rotate: 4, clap: { rotate: -10 } },
    burst: { d: rays, origin: [12, 4.6], opacity: 0, scale: 0.5, clap: { opacity: 1, scale: 1 } },
  },
  timing: {
    left: { span: 0.6, ease: 'outBack' },
    right: { span: 0.6, ease: 'outBack' },
    burst: { delay: 0.45, span: 0.55, ease: 'outBack' },
  },
  transitions: {
    'clap>apart': { burst: { delay: 0, span: 0.35 }, left: { delay: 0.2, span: 0.8 }, right: { delay: 0.2, span: 0.8 } },
  },
}));
