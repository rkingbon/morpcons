/** @mc-source  Island: calm ↔ breezy — the palm trunk bends and its fronds sweep downwind while the waves roll. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob } from '../shapes.js';

const rad = (d) => (d * Math.PI) / 180;
const wave = blob([[3, 20.5], [6, 19.6], [9, 20.5], [12, 19.6], [15, 20.5], [18, 19.6], [21, 20.5]], { closed: false });
const mound = blob([[5, 17.5], [12, 15], [19, 17.5]], { closed: false });
const trunk = (tx, ty) => blob([[11, 15.8], [11.2, 11.5], [tx, ty]], { closed: false });
// Arching frond from the crown (sx, sy) out along angle a.
const frond = (sx, sy, a, len) => {
  const c = Math.cos(rad(a)), s = Math.sin(rad(a));
  return blob([[sx, sy], [sx + c * len * 0.5, sy + s * len * 0.5 - 1], [sx + c * len, sy + s * len + 1.2]], { closed: false });
};
const angles = [192, 238, 302, 348];
const CALM = [12.5, 7.5], BREEZY = [14, 8];

export default registerMorpCon(defineMorpCon({
  name: 'island',
  title: 'Island',
  category: 'outdoors',
  tier: 'paid',
  tags: ['island', 'palm', 'tropical', 'beach', 'ocean'],
  states: ['calm', 'breezy'],
  duration: 600,
  parts: {
    wave: { d: wave },
    mound: { d: mound },
    trunk: { d: trunk(...CALM), breezy: { d: trunk(...BREEZY) } },
    ...Object.fromEntries(angles.map((a, i) => [`f${i}`, {
      d: frond(...CALM, a, 6), origin: BREEZY,
      breezy: { d: frond(...BREEZY, a + (i < 2 ? 28 : 12), i < 2 ? 5.2 : 6.3) },
    }])),
  },
  loops: {
    breezy: (t) => {
      const s = Math.sin((t / 1300) * Math.PI * 2);
      const out = { wave: { x: Math.sin((t / 1600) * Math.PI * 2) * 0.8 } };
      angles.forEach((_, i) => { out[`f${i}`] = { rotate: s * 5 + Math.sin(t / 300 + i) * 1.5 }; });
      return out;
    },
  },
  transitions: {
    'calm>breezy': {
      trunk: { span: 0.7, ease: 'spring' },
      ...Object.fromEntries(angles.map((_, i) => [`f${i}`, { delay: 0.05 + i * 0.05, span: 0.75, ease: 'spring' }])),
    },
    'breezy>calm': {
      trunk: { span: 0.8, ease: 'inOut' },
      ...Object.fromEntries(angles.map((_, i) => [`f${i}`, { span: 0.8, ease: 'inOut' }])),
    },
  },
}));
