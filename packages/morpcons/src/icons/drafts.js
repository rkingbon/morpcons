/** @mc-source  Drafts: empty ↔ saved — a page slides down into the tray and the pencil clicks down onto it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly, polygon } from '../shapes.js';

const f = (n) => Math.round(n * 1000) / 1000;
// Masks live in a part's own coordinate space, so masked parts move by morphing `d`
// (translate dx/dy, scale s and rotate r° about o) instead of by transforms.
const tf = (d, dx, dy, s = 1, r = 0, o = [12, 12]) => {
  const c = Math.cos((r * Math.PI) / 180);
  const n = Math.sin((r * Math.PI) / 180);
  return d.replace(/(-?[\d.]+) (-?[\d.]+)/g, (_, a, b) => {
    const x = (a - o[0]) * s;
    const y = (b - o[1]) * s;
    return `${f(o[0] + x * c - y * n + dx)} ${f(o[1] + x * n + y * c + dy)}`;
  });
};

const WELL = [[2, 13], [7, 13], [9, 16], [15, 16], [17, 13], [22, 13]];
const PEN = polygon([17.5, 3], [20.5, 6], [14, 12.5], [10.8, 13.3], [11.6, 10.1]);
const page = (d) => ({ d: tf(d, 0, -8), opacity: 0, mask: 'pen', saved: { d, opacity: 1 } });

export default registerMorpCon(defineMorpCon({
  name: 'drafts',
  title: 'Drafts',
  category: 'inbox',
  tier: 'free',
  tags: ['drafts', 'draft', 'unsent', 'saved', 'mail', 'folder'],
  states: ['empty', 'saved'],
  duration: 640,
  parts: {
    pen: { role: 'mask', d: PEN, fill: 1, maskWidth: 2.6, origin: [11, 13], rotate: -14, y: -2, saved: { rotate: 0, y: 0 } },
    tray: { d: 'M 2 13 L 2 19 A 2 2 0 0 0 4 21 L 20 21 A 2 2 0 0 0 22 19 L 22 13' },
    well: { d: poly(...WELL) },
    page: page(poly([6, 13], [6, 3], [16, 3])),
    l1: page(line(9, 6.5, 13, 6.5)),
    l2: page(line(9, 9.5, 11, 9.5)),
    pencil: { d: PEN, origin: [11, 13], rotate: -14, y: -2, saved: { rotate: 0, y: 0 } },
  },
  transitions: {
    'empty>saved': {
      page: { span: 0.6, ease: 'out' },
      l1: { delay: 0.05, span: 0.6, ease: 'out' },
      l2: { delay: 0.1, span: 0.6, ease: 'out' },
      pen: { delay: 0.55, span: 0.45, ease: 'outBack' },
      pencil: { delay: 0.55, span: 0.45, ease: 'outBack' },
      tray: { delay: 0.5, span: 0.35, hop: -0.6 },
      well: { delay: 0.5, span: 0.35, hop: -0.8 },
    },
    'saved>empty': {
      pen: { span: 0.4 },
      pencil: { span: 0.4 },
      page: { delay: 0.3, span: 0.6, ease: 'in' },
      l1: { delay: 0.3, span: 0.6, ease: 'in' },
      l2: { delay: 0.3, span: 0.6, ease: 'in' },
    },
  },
}));
