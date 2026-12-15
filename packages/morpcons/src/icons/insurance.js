/** @mc-source  Insurance: idle → covered — a small umbrella spreads wide over the coin and a raindrop slides off its edge. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle } from '../shapes.js';

const f = (n) => Math.round(n * 1000) / 1000;
const P = (x, y) => `${f(x)} ${f(y)}`;
// canopy: left foot → dome (2 cubics) → right foot → 3 scallops back to the left foot
function canopy({ l, r, by, top, ctl, bulge }) {
  const [tx, ty] = top;
  let d = `M ${P(l, by)} C ${P(l, ctl[0])} ${P(tx - ctl[1], ty)} ${P(tx, ty)} C ${P(tx + ctl[1], ty)} ${P(r, ctl[0])} ${P(r, by)}`;
  const w = (r - l) / 3;
  for (let i = 0; i < 3; i++) {
    const a = r - i * w, b = a - w;
    d += ` C ${P(a - w * 0.2, by - bulge)} ${P(b + w * 0.2, by - bulge)} ${P(b, by)}`;
  }
  return d + ' Z';
}
const open = canopy({ l: 2.5, r: 21.5, by: 10, top: [12, 2.5], ctl: [5, 5.2], bulge: 1.5 });
const shut = canopy({ l: 7, r: 17, by: 10, top: [12, 5.5], ctl: [7.5, 3], bulge: 0.8 });
// teardrop with its tip up
const drop = (x, y) => `M ${P(x, y - 2)} C ${P(x + 0.4, y - 1)} ${P(x + 1.3, y - 0.3)} ${P(x + 1.3, y + 0.6)} A 1.3 1.3 0 0 1 ${P(x - 1.3, y + 0.6)} C ${P(x - 1.3, y - 0.3)} ${P(x - 0.4, y - 1)} ${P(x, y - 2)} Z`;

export default registerMorpCon(defineMorpCon({
  name: 'insurance',
  title: 'Insurance',
  category: 'money',
  tier: 'paid',
  tags: ['insurance', 'cover', 'protection', 'policy', 'premium'],
  states: ['idle', 'covered'],
  duration: 620,
  parts: {
    canopy: { d: shut, covered: { d: open } },
    coin: { d: circle(12, 16.5, 4.5) },
    mark: { d: circle(12, 16.5, 1.8) },
    drop: { d: drop(21, 12.5), fill: 1, opacity: 0, y: -1.5, covered: { opacity: 1, y: 2.5 } },
  },
  transitions: {
    'idle>covered': {
      canopy: { span: 0.6, ease: 'outBack' },
      coin: { delay: 0.35, span: 0.35, hop: 0.8 },
      mark: { delay: 0.35, span: 0.35, hop: 0.8 },
      drop: { delay: 0.55, span: 0.45, ease: 'in' },
    },
    'covered>idle': { drop: { span: 0.3 }, canopy: { delay: 0.15, span: 0.6, ease: 'inOut' } },
  },
}));
