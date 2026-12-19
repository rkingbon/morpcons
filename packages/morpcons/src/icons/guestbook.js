/** @mc-source  Guestbook: idle ↔ signed — the pen on the open book glides across the right page, writing a looped signature. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line } from '../shapes.js';

const BOOK = 'M 12 6.5 C 9.5 5 5.5 4.6 2 5.5 L 2 19 C 5.5 18.1 9.5 18.5 12 20 C 14.5 18.5 18.5 18.1 22 19 L 22 5.5 C 18.5 4.6 14.5 5 12 6.5 Z';
const SIG = 'M 14 14.5 C 14.6 11 16.4 10.6 16 13.2 C 15.7 15.2 15.3 16 16.4 14.6 C 17.3 13.4 18 13.2 19.5 13.4';
// pen as a single slanted stroke, nib at (0, 0)
const PEN = 'M 0 0 L 4 -4';
const pen = (x, y) => PEN.replace(/(-?\d+\.?\d*) (-?\d+\.?\d*)/g, (_, a, b) => `${(+a + x).toFixed(2)} ${(+b + y).toFixed(2)}`);

export default registerMorpCon(defineMorpCon({
  name: 'guestbook',
  title: 'Guestbook',
  category: 'community',
  tier: 'paid',
  tags: ['guestbook', 'sign', 'visitors', 'messages', 'wall', 'notes'],
  states: ['idle', 'signed'],
  duration: 900,
  parts: {
    book: { d: BOOK },
    spine: { d: line(12, 6.5, 12, 20) },
    rule: { d: `${line(5, 10, 9.5, 10)} ${line(5, 13.5, 9.5, 13.5)}` },
    sig: { d: SIG, draw: 0, signed: { draw: 1 } },
    pen: { d: pen(14, 14.5), signed: { d: pen(19.5, 13.4) } },
  },
  timing: { sig: { span: 0.85, ease: 'linear', delay: 0.1 }, pen: { span: 0.85, ease: 'linear', delay: 0.1 } },
  transitions: { 'signed>idle': { sig: { delay: 0, span: 0.5, ease: 'inOut' }, pen: { delay: 0, span: 0.5, ease: 'inOut' } } },
}));
