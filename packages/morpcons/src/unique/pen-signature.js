/** @mc-source  Pen → Signed — the pen shrinks down to the line and sweeps right, writing a signature as it goes. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, line } from '../shapes.js';

// A pen from `tip` to `back`, half-width w: 6 points (tip, nib shoulders, rounded back end).
function pen([tx, ty], [bx, by], w) {
  const len = Math.hypot(bx - tx, by - ty);
  const ux = (bx - tx) / len, uy = (by - ty) / len;
  const nx = -uy * w, ny = ux * w;
  const at = (s) => [tx + ux * s, ty + uy * s];
  const nib = at(len * 0.18);
  const band = at(len * 0.62);
  return {
    outline: blob([
      [tx, ty, 0], [nib[0] + nx, nib[1] + ny, 0], [bx + nx, by + ny, 0.35],
      [bx + ux * w * 0.9, by + uy * w * 0.9, 1], [bx - nx, by - ny, 0.35], [nib[0] - nx, nib[1] - ny, 0],
    ]),
    nib: line(nib[0] + nx, nib[1] + ny, nib[0] - nx, nib[1] - ny),
    band: line(band[0] + nx, band[1] + ny, band[0] - nx, band[1] - ny),
  };
}
const big = pen([4, 20], [19.2, 4.8], 2.4);
const small = pen([14.4, 13.2], [20.4, 7.2], 1.9);

const signature = [[3, 15.6], [4.4, 11.4], [5.6, 16.2], [7.4, 12.2], [8.6, 15.8], [10.4, 12.8], [11.8, 15.4], [14.4, 13.2]];

export default registerMorpCon(defineMorpCon({
  name: 'pen-signature',
  title: 'Pen to Signature',
  category: 'communication',
  tier: 'paid',
  tags: ['pen', 'signature', 'sign', 'contract', 'agreement', 'approve', 'write', 'autograph', 'e-sign'],
  states: ['pen', 'signed'],
  duration: 760,
  parts: {
    pen: { d: big.outline, signed: { d: small.outline } },
    nib: { d: big.nib, signed: { d: small.nib } },
    band: { d: big.band, signed: { d: small.band } },
    ink: { d: blob(signature, { closed: false }), draw: 0, signed: { draw: 1 } },
    baseline: { d: line(3, 19.4, 21, 19.4), draw: 0, signed: { draw: 1 } },
  },
  transitions: {
    'pen>signed': {
      pen: { span: 0.85, ease: 'inOut' },
      nib: { span: 0.85, ease: 'inOut' },
      band: { span: 0.85, ease: 'inOut' },
      ink: { delay: 0.05, span: 0.8, ease: 'inOut' },
      baseline: { delay: 0.7, span: 0.3, ease: 'out' },
    },
    'signed>pen': {
      baseline: { span: 0.3 },
      ink: { span: 0.4, ease: 'in' },
      pen: { delay: 0.2, span: 0.8, ease: 'spring' },
      nib: { delay: 0.2, span: 0.8, ease: 'spring' },
      band: { delay: 0.2, span: 0.8, ease: 'spring' },
    },
  },
}));
