/** @mc-source  Flying → Landed — a buzzing bee swoops down and settles on the flower, which dips under its weight. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, circle, ellipsePts, polar } from '../shapes.js';

// Bee in local coordinates (center 0,0, facing right), placed by rotating + moving its points.
const place = (pts, [cx, cy, deg]) => {
  const a = (deg * Math.PI) / 180, c = Math.cos(a), s = Math.sin(a);
  return pts.map(([x, y, k]) => {
    const p = [cx + x * c - y * s, cy + x * s + y * c];
    return k == null ? p : [...p, k];
  });
};
const body = ellipsePts(0, 0, 4.4, 2.9, 12, 180).map((p, i) => (i === 0 ? [-5.2, 0, 0] : p));
const stripe = (x) => {
  const h = 2.9 * Math.sqrt(1 - (x / 4.4) ** 2);
  return [[x, -h], [x, h]];
};
const wingPts = (cx, cy, rx, ry, tilt) => place(ellipsePts(0, 0, rx, ry, 8), [cx, cy, tilt]);
const wingsUp = [wingPts(-1.5, -4.4, 1.3, 1.7, -28), wingPts(1.5, -4.5, 1.3, 1.7, 22)];
const wingsDown = [wingPts(-2.6, -3.9, 1.1, 1.6, -62), wingPts(0, -4.2, 1.1, 1.6, -38)];

const FLY = [6.8, 8, 12]; // x, y, tilt
const LAND = [13.6, 7.8, 0];

const wings = (w, at) => w.map((p) => blob(place(p, at))).join(' ');
const stripes = (at) => [-1.1, 1.5].map((x) => blob(place(stripe(x), at), { closed: false })).join(' ');
const antenna = (at) => blob(place([[3.4, -1.9], [4.5, -3.4], [5.8, -3.7]], at), { closed: false });

// Flower: five petals around (13.6, cy); the landed bee covers the top petal (masked).
const petals = (cy) => {
  const pts = [];
  for (let i = 0; i < 5; i++) {
    const a = -90 + 72 * i;
    pts.push([...polar(13.6, cy, 2.7, a - 36), 0.3], polar(13.6, cy, 5.1, a - 21), polar(13.6, cy, 5.9, a), polar(13.6, cy, 5.1, a + 21));
  }
  return blob(pts);
};

export default registerMorpCon(defineMorpCon({
  name: 'bee-flower',
  title: 'Bee to Flower',
  category: 'nature',
  tier: 'paid',
  tags: ['bee', 'flower', 'land', 'pollinate', 'busy', 'honey', 'spring', 'arrive', 'nature', 'garden'],
  states: ['flying', 'landed'],
  duration: 760,
  parts: {
    shadow: { role: 'mask', d: blob(place(body, FLY)), fill: 1, maskWidth: 1.6, landed: { d: blob(place(body, LAND)) } },
    petals: { d: petals(16), mask: 'shadow', landed: { d: petals(16.5) } },
    center: { d: circle(13.6, 16, 1.1), fill: 1, landed: { d: circle(13.6, 16.5, 1.1) } },
    body: { d: blob(place(body, FLY)), landed: { d: blob(place(body, LAND)) } },
    stripes: { d: stripes(FLY), landed: { d: stripes(LAND) } },
    antenna: { d: antenna(FLY), landed: { d: antenna(LAND) } },
    wings: { d: wings(wingsUp, FLY), origin: place([[0.3, -2.5]], FLY)[0], landed: { d: wings(wingsDown, LAND) } },
  },
  transitions: {
    'flying>landed': {
      body: { span: 0.75, ease: 'inOut' },
      shadow: { span: 0.75, ease: 'inOut' },
      stripes: { span: 0.75, ease: 'inOut' },
      antenna: { span: 0.75, ease: 'inOut' },
      wings: { span: 0.85, ease: 'inOut' },
      petals: { delay: 0.6, span: 0.4, ease: 'spring' },
      center: { delay: 0.6, span: 0.4, ease: 'spring' },
    },
    'landed>flying': {
      wings: { span: 0.4, ease: 'out' },
      body: { delay: 0.15, span: 0.85, ease: 'inOut' },
      shadow: { delay: 0.15, span: 0.85, ease: 'inOut' },
      stripes: { delay: 0.15, span: 0.85, ease: 'inOut' },
      antenna: { delay: 0.15, span: 0.85, ease: 'inOut' },
      petals: { delay: 0.15, span: 0.5, ease: 'outBack' },
      center: { delay: 0.15, span: 0.5, ease: 'outBack' },
    },
  },
  loops: {
    flying: (t) => {
      const bob = { y: Math.sin(t / 380) * 0.5 };
      return { body: bob, shadow: bob, stripes: bob, antenna: bob, wings: { ...bob, rotate: Math.sin(t / 45) * 6 } };
    },
  },
}));
