/** @mc-source  ABC Blocks: scattered ↔ stacked — three tilted letter blocks tumble into a neat pyramid, the A block hopping on top. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, poly, rect } from '../shapes.js';

const S = 7.5;
// Stacked positions (top-left corners); scattered = offsets + tilt applied as transforms.
const POS = { a: [8.25, 6], b: [14, 13.5], c: [2.5, 13.5] };
const SCATTER = { a: { x: 6.5, y: -1.5, rotate: 20 }, b: { x: 0.3, y: 0, rotate: -8 }, c: { x: -0.3, y: 0, rotate: -6 } };

const block = (k, glyph) => {
  const [x, y] = POS[k];
  const origin = [x + S / 2, y + S];
  const t = { origin, ...SCATTER[k], stacked: { x: 0, y: 0, rotate: 0 } };
  return { [`${k}Box`]: { d: rect(x, y, S, S, 1.5), ...t }, [`${k}Glyph`]: { d: glyph(x + S / 2, y + S / 2), ...t } };
};

const glyphA = (cx, cy) => poly([cx - 1.6, cy + 1.9], [cx, cy - 1.9], [cx + 1.6, cy + 1.9]);
const glyphB = (cx, cy) => `M ${cx - 1.2} ${cy + 1.9} L ${cx - 1.2} ${cy - 1.9} L ${cx + 0.2} ${cy - 1.9} A 0.95 0.95 0 0 1 ${cx + 0.2} ${cy} L ${cx - 1.2} ${cy} M ${cx + 0.2} ${cy} A 0.95 0.95 0 0 1 ${cx + 0.2} ${cy + 1.9} Z`;
const glyphC = (cx, cy) => arc(cx, cy, 1.9, 50, 310);

const parts = { ...block('c', glyphC), ...block('b', glyphB), ...block('a', glyphA) };
const tm = (delay, extra = {}) => ({ delay, span: 1 - delay, ease: 'outBack', ...extra });

export default registerMorpCon(defineMorpCon({
  name: 'abc-blocks',
  title: 'ABC Blocks',
  category: 'learning',
  tier: 'paid',
  tags: ['abc', 'blocks', 'kids', 'alphabet', 'preschool'],
  states: ['scattered', 'stacked'],
  duration: 620,
  parts,
  transitions: {
    'scattered>stacked': {
      bBox: tm(0), bGlyph: tm(0),
      aBox: tm(0.25, { hop: 2 }), aGlyph: tm(0.25, { hop: 2 }),
    },
    'stacked>scattered': {
      aBox: tm(0, { ease: 'out', hop: 2 }), aGlyph: tm(0, { ease: 'out', hop: 2 }),
      bBox: tm(0.3), bGlyph: tm(0.3),
    },
  },
}));
