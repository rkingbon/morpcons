/** @mc-source  Hearing Aid: off ↔ on — the aid tucked behind the ear lights up and two small sound arcs pulse out of it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, circle, polar } from '../shapes.js';

// Ear (Lucide proportions) scaled to the left half.
const s = 0.72, ox = 2.5, oy = 5.5;
const P = (x, y) => `${(ox + (x - 6) * s).toFixed(3)} ${(oy + (y - 2) * s).toFixed(3)}`;
const r = (v) => (v * s).toFixed(3);
const outer = `M ${P(6, 8.5)} A ${r(6.5)} ${r(6.5)} 0 1 1 ${P(19, 8.5)} C ${P(19, 14.5)} ${P(13, 14.5)} ${P(13, 18.5)} A ${r(3.5)} ${r(3.5)} 0 1 1 ${P(6, 18.5)}`;
const inner = `M ${P(15, 8.5)} A ${r(2.5)} ${r(2.5)} 0 0 0 ${P(10, 8.5)} L ${P(10, 9.5)} A ${r(2)} ${r(2)} 0 1 1 ${P(10, 13.5)}`;
// Aid: a curved body hugging the back of the ear, with a light at its lower end.
const C = [ox + 6.5 * s, oy + 6.5 * s];
const aid = arc(C[0], C[1], 7.6, -110, 15);
const L = polar(C[0], C[1], 7.6, 15);
const W = [L[0] + 0.5, L[1]];

export default registerMorpCon(defineMorpCon({
  name: 'hearing-aid',
  title: 'Hearing Aid',
  category: 'inclusive',
  tier: 'free',
  tags: ['hearing aid', 'hearing', 'deaf', 'ear', 'audio', 'assistive'],
  states: ['off', 'on'],
  duration: 500,
  parts: {
    outer: { d: outer },
    inner: { d: inner },
    aid: { d: aid },
    led: { d: circle(L[0], L[1], 1.2), origin: L, fill: 1, scale: 0, opacity: 0, on: { scale: 1, opacity: 1 } },
    wave1: { d: arc(W[0], W[1], 3.5, -45, 45), origin: W, draw: 0, opacity: 0, on: { draw: 1, opacity: 1 } },
    wave2: { d: arc(W[0], W[1], 6, -40, 40), origin: W, draw: 0, opacity: 0, on: { draw: 1, opacity: 1 } },
  },
  transitions: {
    'off>on': { led: { span: 0.5, ease: 'outBack' }, wave1: { delay: 0.35, span: 0.45, ease: 'out' }, wave2: { delay: 0.5, span: 0.5, ease: 'out' } },
    'on>off': { wave2: { span: 0.4 }, wave1: { delay: 0.1, span: 0.4 }, led: { delay: 0.3, span: 0.7 } },
  },
  loops: {
    on: (t) => ({ led: { opacity: 0.75 + 0.25 * Math.cos(t / 240 + 1) }, wave1: { opacity: 0.65 + 0.35 * Math.cos(t / 240) }, wave2: { opacity: 0.65 + 0.35 * Math.cos(t / 240 - 1.2) } }),
  },
}));
