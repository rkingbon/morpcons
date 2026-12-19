/** @mc-source  Night Mode: off ↔ on — the lens glass waxes into a rising crescent moon and a star twinkles in beside it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, circle as ring, polar, sparkle } from '../shapes.js';

const MC = [11.5, 12.5], MR = 5.2;
const IC = [MC[0] + 3 * Math.SQRT1_2, MC[1] - 3 * Math.SQRT1_2];
const IR = Math.hypot(MC[0] + MR - IC[0], MC[1] - IC[1]);
const OUT = [0, 67.5, 135, 202.5, 270];
const IN = [185, 135, 85];
const MOON = blob([
  ...OUT.map((a, i) => [...polar(MC[0], MC[1], MR, a), i === 0 || i === 4 ? 0 : 1]),
  ...IN.map((a) => polar(IC[0], IC[1], IR, a)),
]);
const GLASS = blob([0, 45, 90, 135, 180, 225, 270, 315].map((a) => polar(12, 12, 3.5, a)));
const STAR = [17, 7.5];

export default registerMorpCon(defineMorpCon({
  name: 'night-mode',
  title: 'Night Mode',
  category: 'camera',
  tier: 'paid',
  tags: ['night', 'mode', 'low', 'light', 'dark'],
  states: ['off', 'on'],
  duration: 700,
  parts: {
    lens: { d: ring(12, 12, 9.5) },
    moon: { d: GLASS, origin: [12, 12], on: { d: MOON } },
    star: { d: sparkle(STAR[0], STAR[1], 2.3, 0.7), origin: STAR, opacity: 0, scale: 0.2, on: { opacity: 1, scale: 1 } },
  },
  timing: { moon: { span: 0.75, ease: 'inOut', hop: 1.2 }, star: { delay: 0.45, span: 0.55, ease: 'outBack' } },
  transitions: { 'on>off': { star: { delay: 0, span: 0.4, ease: 'inOut' }, moon: { delay: 0.2, span: 0.8, hop: 0 } } },
  loops: {
    on: (t) => ({ star: { scale: 1 + 0.18 * Math.sin((t / 900) * Math.PI * 2), rotate: 8 * Math.sin((t / 1800) * Math.PI * 2) } }),
  },
}));
