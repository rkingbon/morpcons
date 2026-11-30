/** @mc-source  Summer → Autumn → Fallen — the fresh leaf on its twig droops and curls, then lets go and drifts down to the ground. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, line, poly } from '../shapes.js';

const SIDE = 6; // points per side between base and tip → 14 points in total

/**
 * Leaf outline along a (possibly bent) axis from `base` to `tip`.
 * `w` = half width, `bend` = sideways offset that grows toward the tip (a curl), `jag` = ragged edge.
 */
function leaf(base, tip, w, bend = 0, jag = 0) {
  const [bx, by] = base, [tx, ty] = tip;
  const len = Math.hypot(tx - bx, ty - by);
  const ux = (tx - bx) / len, uy = (ty - by) / len; // along
  const nx = -uy, ny = ux; // normal
  const axis = (s) => {
    const o = bend * s * s;
    return [bx + (tx - bx) * s + nx * o, by + (ty - by) * s + ny * o];
  };
  const half = (s) => w * Math.pow(Math.sin(Math.PI * Math.min(1, s * 1.05)), 0.75);
  const pts = [[...axis(0), 0.2]];
  for (let i = 1; i <= SIDE; i++) {
    const s = i / (SIDE + 1);
    const [x, y] = axis(s);
    const h = half(s) * (1 + (i % 2 ? jag : -jag));
    pts.push([x + nx * h, y + ny * h]);
  }
  pts.push([...axis(1), 0.15]);
  for (let i = SIDE; i >= 1; i--) {
    const s = i / (SIDE + 1);
    const [x, y] = axis(s);
    const h = half(s) * (1 + (i % 2 ? -jag : jag));
    pts.push([x - nx * h, y - ny * h]);
  }
  return pts;
}
const vein = (base, tip, bend = 0) => {
  const [bx, by] = base, [tx, ty] = tip;
  const len = Math.hypot(tx - bx, ty - by);
  const nx = -(ty - by) / len, ny = (tx - bx) / len;
  return blob([0, 0.4, 0.78].map((s) => [bx + (tx - bx) * s + nx * bend * s * s, by + (ty - by) * s + ny * bend * s * s]), { closed: false });
};

const summer = { base: [9.6, 7], tip: [19.8, 17], w: 3.8, bend: 0, jag: 0 };
const autumn = { base: [9.6, 7], tip: [11, 19.6], w: 3.3, bend: -3.4, jag: 0.12 };
const fallen = { base: [6.4, 17.8], tip: [19.2, 12.2], w: 3, bend: 2.4, jag: 0.06 };
const L = (o) => blob(leaf(o.base, o.tip, o.w, o.bend, o.jag));
const V = (o) => vein(o.base, o.tip, o.bend);

export default registerMorpCon(defineMorpCon({
  name: 'leaf-fall',
  title: 'Leaf to Fallen',
  category: 'nature',
  tier: 'paid',
  tags: ['leaf', 'autumn', 'fall', 'season', 'drop', 'tree', 'change', 'nature', 'archive'],
  states: ['summer', 'autumn', 'fallen'],
  duration: 760,
  parts: {
    twig: { d: line(3, 4, 16, 4) + ' ' + line(12.6, 4, 15, 2.4) },
    stem: { d: line(8.8, 4, 9.6, 7), origin: [8.8, 4], fallen: { d: line(4.2, 18.8, 6.4, 17.8) } },
    leaf: { d: L(summer), origin: [8.8, 4], autumn: { d: L(autumn) }, fallen: { d: L(fallen) } },
    vein: { d: V(summer), origin: [8.8, 4], autumn: { d: V(autumn) }, fallen: { d: V(fallen) } },
    ground: { d: line(3, 21.4, 21, 21.4), draw: 0, opacity: 0, fallen: { draw: 1, opacity: 1 } },
  },
  transitions: {
    'summer>autumn': {
      leaf: { span: 0.85, ease: 'spring' },
      stem: { span: 0.85, ease: 'spring' },
      vein: { span: 0.85, ease: 'spring' },
    },
    'autumn>fallen': {
      leaf: { span: 0.9, ease: 'inOut', wiggle: 10 },
      stem: { span: 0.9, ease: 'inOut', wiggle: 10 },
      vein: { span: 0.9, ease: 'inOut', wiggle: 10 },
      ground: { delay: 0.5, span: 0.5, ease: 'out' },
    },
    'summer>fallen': {
      leaf: { span: 0.9, ease: 'inOut', wiggle: 10 },
      stem: { span: 0.9, ease: 'inOut', wiggle: 10 },
      vein: { span: 0.9, ease: 'inOut', wiggle: 10 },
      ground: { delay: 0.5, span: 0.5, ease: 'out' },
    },
    'fallen>autumn': {
      ground: { span: 0.35 },
      leaf: { delay: 0.1, span: 0.9, ease: 'inOut' },
      stem: { delay: 0.1, span: 0.9, ease: 'inOut' },
      vein: { delay: 0.1, span: 0.9, ease: 'inOut' },
    },
    'fallen>summer': {
      ground: { span: 0.35 },
      leaf: { delay: 0.1, span: 0.9, ease: 'inOut' },
      stem: { delay: 0.1, span: 0.9, ease: 'inOut' },
      vein: { delay: 0.1, span: 0.9, ease: 'inOut' },
    },
    'autumn>summer': {
      leaf: { span: 0.85, ease: 'outBack' },
      stem: { span: 0.85, ease: 'outBack' },
      vein: { span: 0.85, ease: 'outBack' },
    },
  },
  loops: {
    autumn: (t) => {
      const r = { rotate: Math.sin(t / 600) * 3 };
      return { leaf: r, vein: r, stem: r };
    },
  },
}));
