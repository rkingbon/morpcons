/** @mc-source  Swatches: stacked ↔ fanned — the colour cards fan out from their pivot pin, each one masking the card behind it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, rect } from '../shapes.js';

const P = [7.5, 17.5];
const card = rect(4, 2.5, 7, 18.5, 2.5);
const band = line(4.5, 7, 10.5, 7);
// angles per card (back, middle, front): a slightly splayed upright stack
const STACK = [12, 6, 0];
const SHIFT = 2.5; // the narrow stack sits centred, the fan spreads from the left
const FAN = [64, 32, 0];

const cardPart = (i, extra = {}) => ({ d: card, origin: P, rotate: STACK[i], x: SHIFT, fanned: { rotate: FAN[i], x: 0 }, ...extra });
// a mask is drawn in the masked card's own frame, so it turns by the difference of angles
const maskPart = (i) => ({ role: 'mask', d: card, fill: 1, maskWidth: 1.6, origin: P, rotate: STACK[i + 1] - STACK[i], fanned: { rotate: FAN[i + 1] - FAN[i] } });

export default registerMorpCon(defineMorpCon({
  name: 'swatches',
  title: 'Swatches',
  category: 'creative',
  tier: 'paid',
  tags: ['swatches', 'colors', 'samples', 'palette'],
  states: ['stacked', 'fanned'],
  duration: 600,
  parts: {
    m0: maskPart(0),
    m1: maskPart(1),
    back: cardPart(0, { mask: 'm0' }),
    mid: cardPart(1, { mask: 'm1' }),
    front: cardPart(2),
    band: { d: band, x: SHIFT, fanned: { x: 0 } },
    pin: { d: circle(P[0], P[1], 1), fill: 1, x: SHIFT, fanned: { x: 0 } },
  },
  transitions: {
    'stacked>fanned': {
      back: { span: 0.9, ease: 'outBack' },
      m0: { span: 0.9, ease: 'outBack' },
      mid: { delay: 0.1, span: 0.9, ease: 'outBack' },
      m1: { delay: 0.1, span: 0.9, ease: 'outBack' },
    },
    'fanned>stacked': {
      mid: { span: 0.8, ease: 'inOut' },
      m1: { span: 0.8, ease: 'inOut' },
      back: { delay: 0.12, span: 0.88, ease: 'inOut' },
      m0: { delay: 0.12, span: 0.88, ease: 'inOut' },
    },
  },
}));
