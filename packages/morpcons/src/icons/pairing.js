/** @mc-source  Pairing: unpaired → paired — two chain links slide together along the diagonal and hook into each other. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line } from '../shapes.js';

const f = (n) => String(Math.round(n * 1000) / 1000);

/** Capsule (stadium) centred at (cx, cy), `len` long and `w` wide, rotated `deg`. Same commands for any numbers. */
function capsule(cx, cy, len, w, deg) {
  const a = (deg * Math.PI) / 180;
  const ux = Math.cos(a);
  const uy = Math.sin(a);
  const nx = -uy;
  const ny = ux;
  const r = w / 2;
  const h = len / 2 - r;
  const p = (s, t) => `${f(cx + ux * s + nx * t)} ${f(cy + uy * s + ny * t)}`;
  return `M ${p(-h, -r)} L ${p(h, -r)} A ${f(r)} ${f(r)} 0 0 1 ${p(h, r)} L ${p(-h, r)} A ${f(r)} ${f(r)} 0 0 1 ${p(-h, -r)} Z`;
}

const LEN = 10;
const W = 5.5;
const ANG = -45;

export default registerMorpCon(defineMorpCon({
  name: 'pairing',
  title: 'Pairing',
  category: 'networks',
  tier: 'paid',
  tags: ['pair', 'pairing', 'connect device', 'link', 'bond', 'accessory'],
  states: ['unpaired', 'paired'],
  duration: 520,
  parts: {
    linkA: { d: capsule(7.3, 16.7, LEN, W, ANG), origin: [12, 12], paired: { d: capsule(9.9, 14.1, LEN, W, ANG) } },
    linkB: { d: capsule(16.7, 7.3, LEN, W, ANG), origin: [12, 12], paired: { d: capsule(14.1, 9.9, LEN, W, ANG) } },
    // little "broken" marks beside the gap, gone once paired
    tick1: { d: line(8.5, 9.5, 7, 8), origin: [8, 9], paired: { opacity: 0, scale: 0.4 } },
    tick2: { d: line(15.5, 14.5, 17, 16), origin: [16, 15], paired: { opacity: 0, scale: 0.4 } },
  },
  transitions: {
    'unpaired>paired': {
      tick1: { span: 0.35 },
      tick2: { span: 0.35 },
      linkA: { delay: 0.15, span: 0.7, ease: 'outBack', pop: 0.04 },
      linkB: { delay: 0.15, span: 0.7, ease: 'outBack', pop: 0.04 },
    },
    'paired>unpaired': { linkA: { span: 0.65, ease: 'out' }, linkB: { span: 0.65, ease: 'out' }, tick1: { delay: 0.5, span: 0.5, ease: 'outBack' }, tick2: { delay: 0.5, span: 0.5, ease: 'outBack' } },
  },
}));
