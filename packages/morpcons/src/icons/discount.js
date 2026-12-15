/** @mc-source  Discount: idle ↔ applied — the percent sign spins while its round badge ripples into a scalloped sticker that pops. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, polar } from '../shapes.js';

const f = (n) => Math.round(n * 1000) / 1000;
// 12 arcs around the centre: with r = R they trace a circle, with a small r they bulge into scallops.
const badge = (R, r) => {
  const pts = Array.from({ length: 12 }, (_, i) => polar(12, 12, R, -90 + i * 30));
  return `M ${f(pts[0][0])} ${f(pts[0][1])} ` + pts.map((_, i) => {
    const [x, y] = pts[(i + 1) % 12];
    return `A ${f(r)} ${f(r)} 0 0 1 ${f(x)} ${f(y)}`;
  }).join(' ') + ' Z';
};
const R2 = 7.4;
const chord = 2 * R2 * Math.sin(Math.PI / 12);
const spin = { origin: [12, 12], applied: { rotate: 360 } };

export default registerMorpCon(defineMorpCon({
  name: 'discount',
  title: 'Discount',
  category: 'retail',
  tier: 'free',
  tags: ['discount', 'percent off', 'sale', 'promo', 'deal'],
  states: ['idle', 'applied'],
  duration: 700,
  parts: {
    badge: { d: badge(9, 9), origin: [12, 12], applied: { d: badge(R2, (chord / 2) * 1.02), rotate: 15 } },
    slash: { d: line(15, 9, 9, 15), ...spin },
    a: { d: circle(9.5, 9.5, 1.1), ...spin },
    b: { d: circle(14.5, 14.5, 1.1), ...spin },
  },
  timing: {
    badge: { delay: 0.2, span: 0.8, ease: 'outBack', pop: 0.14 },
    slash: { span: 0.85, ease: 'inOut' },
    a: { span: 0.85, ease: 'inOut' },
    b: { span: 0.85, ease: 'inOut' },
  },
  transitions: { 'applied>idle': { badge: { delay: 0, span: 0.7, ease: 'inOut', pop: 0 } } },
}));
