/** @mc-source  Invest: idle ↔ growing — a sprout shoots up out of the coin and unfurls two leaves. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line } from '../shapes.js';

const f = (n) => Math.round(n * 1000) / 1000;
// Leaf from base b to tip t, bulging by w on each side.
const leaf = ([bx, by], [tx, ty], w) => {
  const mx = (bx + tx) / 2, my = (by + ty) / 2, dx = tx - bx, dy = ty - by, L = Math.hypot(dx, dy) || 1;
  const nx = (-dy / L) * w, ny = (dx / L) * w;
  return `M ${f(bx)} ${f(by)} Q ${f(mx + nx)} ${f(my + ny)} ${f(tx)} ${f(ty)} Q ${f(mx - nx)} ${f(my - ny)} ${f(bx)} ${f(by)} Z`;
};

export default registerMorpCon(defineMorpCon({
  name: 'invest',
  title: 'Invest',
  category: 'money',
  tier: 'paid',
  tags: ['invest', 'growth', 'returns', 'portfolio', 'wealth'],
  states: ['idle', 'growing'],
  duration: 640,
  parts: {
    coin: { d: circle(12, 16, 5) },
    mark: { d: line(12, 14.5, 12, 17.5) },
    stem: { d: line(12, 11, 12, 9.5), growing: { d: line(12, 11, 12, 5.5) } },
    leafL: { d: leaf([12, 9.8], [11, 8.6], 0.3), opacity: 0, growing: { d: leaf([12, 8], [5.5, 4.5], 2.2), opacity: 1 } },
    leafR: { d: leaf([12, 9.8], [13, 8.6], 0.3), opacity: 0, growing: { d: leaf([12, 7], [18.5, 3.5], -2.2), opacity: 1 } },
  },
  transitions: {
    'idle>growing': {
      stem: { span: 0.5, ease: 'out' },
      leafL: { delay: 0.3, span: 0.7, ease: 'outBack' }, leafR: { delay: 0.4, span: 0.6, ease: 'outBack' },
      coin: { span: 0.35, pop: 0.05 }, mark: { span: 0.35, pop: 0.05 },
    },
    'growing>idle': { leafL: { span: 0.5 }, leafR: { span: 0.5 }, stem: { delay: 0.35, span: 0.65 } },
  },
}));
