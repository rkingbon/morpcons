/** @mc-source  Umbrella: closed ↔ open — the folded canopy springs open into a scalloped dome. */
import { defineMorpCon, registerMorpCon } from '../core.js';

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
const open = canopy({ l: 2, r: 22, by: 12, top: [12, 2.5], ctl: [6.5, 5.6], bulge: 1.8 });
const closed = canopy({ l: 8.5, r: 15.5, by: 15, top: [12, 2.5], ctl: [9, 1.6], bulge: 0.8 });
const handle = (y0) => `M 12 ${y0} L 12 19.5 A 2 2 0 0 0 16 19.5`;

export default registerMorpCon(defineMorpCon({
  name: 'umbrella',
  title: 'Umbrella',
  category: 'weather',
  tier: 'paid',
  tags: ['umbrella', 'rain', 'weather', 'protection', 'insurance', 'cover', 'open', 'closed'],
  states: ['closed', 'open'],
  duration: 560,
  parts: {
    canopy: { d: closed, open: { d: open } },
    handle: { d: handle(15), open: { d: handle(12) } },
    // closed only: the twisted crease of the furled canopy
    fold: { d: 'M 12 5 C 13.4 8.5 13.4 11.5 11.2 14.8', open: { draw: 0, opacity: 0 } },
  },
  timing: {
    canopy: { ease: 'outBack' },
    fold: { span: 0.3 },
  },
  transitions: {
    'open>closed': {
      canopy: { ease: 'inOut', span: 0.7 },
      fold: { delay: 0.65, span: 0.35, ease: 'out' },
    },
  },
}));
