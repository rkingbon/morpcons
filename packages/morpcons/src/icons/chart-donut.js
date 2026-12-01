/** @mc-source  Donut Chart: low ↔ high — the highlighted segment sweeps clockwise from a quarter to three quarters. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, polar } from '../shapes.js';

const f = (n) => String(Math.round(n * 1000) / 1000);
const R = 9;
const r = 5.5;

// Annular sector from -90° clockwise over `span` degrees, in two halves so any span up to 360 morphs.
function sector(span) {
  const a0 = -90;
  const am = a0 + span / 2;
  const a1 = a0 + span;
  const [ox0, oy0] = polar(12, 12, R, a0);
  const [oxm, oym] = polar(12, 12, R, am);
  const [ox1, oy1] = polar(12, 12, R, a1);
  const [ix1, iy1] = polar(12, 12, r, a1);
  const [ixm, iym] = polar(12, 12, r, am);
  const [ix0, iy0] = polar(12, 12, r, a0);
  return (
    `M ${f(ox0)} ${f(oy0)} A ${R} ${R} 0 0 1 ${f(oxm)} ${f(oym)} A ${R} ${R} 0 0 1 ${f(ox1)} ${f(oy1)} ` +
    `L ${f(ix1)} ${f(iy1)} A ${r} ${r} 0 0 0 ${f(ixm)} ${f(iym)} A ${r} ${r} 0 0 0 ${f(ix0)} ${f(iy0)} Z`
  );
}

export default registerMorpCon(defineMorpCon({
  name: 'chart-donut',
  title: 'Donut Chart',
  category: 'data-visuals',
  tier: 'free',
  tags: ['donut', 'ring', 'chart', 'share', 'percentage'],
  states: ['low', 'high'],
  duration: 600,
  parts: {
    outer: { d: circle(12, 12, R) },
    inner: { d: circle(12, 12, r) },
    segment: { d: sector(90), fill: 1, high: { d: sector(270) } },
  },
  transitions: {
    'low>high': { segment: { ease: 'out' } },
    'high>low': { segment: { ease: 'inOut' } },
  },
}));
