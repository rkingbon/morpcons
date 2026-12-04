/** @mc-source  Health Insurance: idle ↔ covered — the furled umbrella springs open into a scalloped canopy over the medical cross. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line } from '../shapes.js';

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
const open = canopy({ l: 2.5, r: 21.5, by: 10, top: [12, 2.5], ctl: [5.5, 5.6], bulge: 1.6 });
const closed = canopy({ l: 6, r: 18, by: 10, top: [12, 3.5], ctl: [7, 3.4], bulge: 1.2 });

export default registerMorpCon(defineMorpCon({
  name: 'health-insurance',
  title: 'Health Insurance',
  category: 'health',
  tier: 'paid',
  tags: ['insurance', 'health', 'coverage', 'plan', 'policy'],
  states: ['idle', 'covered'],
  duration: 580,
  parts: {
    canopy: { d: closed, covered: { d: open } },
    crossV: { d: line(12, 13.5, 12, 19.5), origin: [12, 16.5] },
    crossH: { d: line(9, 16.5, 15, 16.5), origin: [12, 16.5] },
  },
  timing: { canopy: { ease: 'outBack' } },
  transitions: {
    'idle>covered': { canopy: { span: 0.75 }, crossV: { delay: 0.5, span: 0.5, pop: 0.18 }, crossH: { delay: 0.5, span: 0.5 } },
    'covered>idle': { canopy: { ease: 'inOut', span: 0.7 } },
  },
}));
