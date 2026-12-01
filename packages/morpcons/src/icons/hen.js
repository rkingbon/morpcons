/** @mc-source  Hen: idle ↔ pecking — the body tips forward and the head swings down to the ground, then keeps pecking. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, circle, line, poly } from '../shapes.js';

// Body with a short neck; the round head sits on top of it and is a separate part (it hides the neck behind it).
const body = blob([
  [3.6, 5.6, 0], [6.6, 10], [10, 11.2], [12.4, 10.2], [13.8, 8], [16, 8.4],
  [16.8, 10.8], [17.6, 13.8], [15.4, 17.4], [10.6, 18.4], [6.4, 16.6], [4, 12.4],
]);
const head = circle(15.6, 6.6, 2.7);
const comb = poly([13.8, 4.4], [14.2, 2.4], [15.4, 3.4], [16.6, 2.2], [17.2, 4]);
const beak = poly([18.2, 5.8], [20.4, 6.8], [18, 7.8]);
const wing = blob([[7.4, 13.2], [10.6, 15.6], [14, 13.6]], { closed: false });

// Pecking = body tilts B° around the feet F, the head swings a further H° around the neck P,
// and everything slides back by DX so it stays in the frame.
const F = [11.6, 20.5], P = [14, 10.4], B = 22, H = 78, DX = -3.2;
const rotP = ([x, y], [ox, oy], deg) => {
  const a = (deg * Math.PI) / 180, c = Math.cos(a), s = Math.sin(a);
  return [ox + (x - ox) * c - (y - oy) * s, oy + (x - ox) * s + (y - oy) * c];
};
const P2 = rotP(P, F, B);
const BODY = { rotate: B, x: DX };
const HEAD = { rotate: B + H, x: P2[0] - P[0] + DX, y: P2[1] - P[1] };
const legTops = [[10, 18.4], [13.2, 18]];
const legs = (bent) => legTops.map((p, i) => {
  const [x, y] = bent ? rotP(p, F, B) : p;
  return line(x + (bent ? DX : 0), y, [10, 13.2][i] + (bent ? DX + 0.6 : 0), 20.6);
}).join(' ');

const bodyPart = (d, extra = {}) => ({ d, origin: F, ...extra, pecking: { ...BODY } });
const headPart = (d, extra = {}) => ({ d, origin: P, ...extra, pecking: { ...HEAD } });
const ALL = ['body', 'wing', 'head', 'comb', 'beak', 'eye', 'neckCut', 'legs'];

export default registerMorpCon(defineMorpCon({
  name: 'hen',
  title: 'Hen',
  category: 'creatures',
  tier: 'paid',
  tags: ['hen', 'chicken', 'poultry', 'farm', 'bird'],
  states: ['idle', 'pecking'],
  duration: 580,
  parts: {
    // Lives in the body's frame, so it only needs the head's extra swing.
    neckCut: { role: 'mask', d: head, fill: 1, maskWidth: 1, origin: P, pecking: { rotate: H } },
    body: bodyPart(body, { mask: 'neckCut' }),
    wing: bodyPart(wing),
    legs: { d: legs(false), pecking: { d: legs(true) } },
    head: headPart(head),
    comb: headPart(comb),
    beak: headPart(beak),
    eye: headPart(circle(16.4, 6.2, 0.8), { fill: 1 }),
  },
  transitions: {
    'idle>pecking': Object.fromEntries(ALL.map((k) => [k, { span: 0.8, ease: 'outBack' }])),
    'pecking>idle': Object.fromEntries(ALL.map((k) => [k, { span: 0.8, ease: 'inOut' }])),
  },
  loops: {
    pecking: (t) => {
      const r = -Math.pow(Math.max(0, Math.sin(t / 170)), 2) * 18;
      return { head: { rotate: r }, comb: { rotate: r }, beak: { rotate: r }, eye: { rotate: r }, neckCut: { rotate: r } };
    },
  },
}));
