/** @mc-source  Postcard: front ↔ back — the card flips edge-on and turns over from a landscape picture to the address side with lines and a stamp box. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly, rect } from '../shapes.js';

const f = (n) => Math.round(n * 1000) / 1000;
// Mirror a path of plain coordinate pairs (M/L/C/Z only) around x = 12: morphing to it passes edge-on, a real flip.
const mirror = (d) => {
  let i = 0;
  return d.replace(/-?\d+\.?\d*/g, (m) => (i++ % 2 === 0 ? f(24 - parseFloat(m)) : m));
};
const ell = (cx, cy, rx, ry) => `M ${f(cx - rx)} ${cy} A ${f(Math.abs(rx))} ${ry} 0 0 1 ${f(cx + rx)} ${cy} A ${f(Math.abs(rx))} ${ry} 0 0 1 ${f(cx - rx)} ${cy}`;
const CARD = rect(2, 5, 20, 14, 2);
const front = (d) => ({ d, back: { d: mirror(d), opacity: 0 } });
const back = (d) => ({ d: mirror(d), opacity: 0, back: { d, opacity: 1 } });

export default registerMorpCon(defineMorpCon({
  name: 'postcard',
  title: 'Postcard',
  category: 'inbox',
  tier: 'paid',
  tags: ['postcard', 'greeting', 'travel', 'mail', 'post', 'card'],
  states: ['front', 'back'],
  duration: 720,
  ease: 'inOut',
  parts: {
    card: { d: CARD, back: { d: mirror(CARD) } },
    sun: { d: ell(7.5, 9.5, 1.5, 1.5), back: { d: ell(16.5, 9.5, -1.5, 1.5), opacity: 0 } },
    hills: front(poly([5, 16], [9, 12], [12, 15], [14.5, 12.5], [19, 16])),
    div: back(line(12, 8, 12, 16)),
    box: back(rect(15.5, 7.5, 3.5, 4, 0.5)),
    m1: back(line(5, 10, 9, 10)),
    m2: back(line(5, 13, 8, 13)),
    a1: back(line(14.5, 14.5, 19, 14.5)),
  },
  timing: {
    card: { hop: 1.2 },
    sun: { hop: 1.2 },
    hills: { hop: 1.2 },
    div: { hop: 1.2 },
    box: { hop: 1.2 },
    m1: { hop: 1.2 },
    m2: { hop: 1.2 },
    a1: { hop: 1.2 },
  },
}));
