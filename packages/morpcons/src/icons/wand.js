/** @mc-source  Magic wand: idle ↔ casting — the wand flicks up and sparkles burst from its star. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, sparkle } from '../shapes.js';

const H = [4, 20]; // handle end (pivot)
const rot = ([x, y], deg) => {
  const r = (deg * Math.PI) / 180, dx = x - H[0], dy = y - H[1];
  return [H[0] + dx * Math.cos(r) - dy * Math.sin(r), H[1] + dx * Math.sin(r) + dy * Math.cos(r)];
};
const STAR = [15.5, 8.5];
const TIP = [11.9, 12.1];
const TILT = -14;
const star2 = rot(STAR, TILT);
const tip2 = rot(TIP, TILT);

// sparkles that burst out of the star while casting (start hidden inside the star)
const bursts = {
  s1: { at: [20, 3.6], r: 1.9 },
  s2: { at: [19.6, 10.8], r: 1.5 },
  s3: { at: [6, 7.6], r: 1.3 },
};
const burstParts = {};
for (const [k, { at, r }] of Object.entries(bursts)) {
  burstParts[k] = {
    d: sparkle(STAR[0], STAR[1], r, r * 0.3),
    origin: at,
    scale: 0,
    opacity: 0,
    casting: { d: sparkle(at[0], at[1], r, r * 0.3), scale: 1, opacity: 1 },
  };
}

export default registerMorpCon(defineMorpCon({
  name: 'wand',
  title: 'Magic Wand',
  category: 'ai',
  tier: 'paid',
  tags: ['wand', 'magic', 'ai', 'enhance', 'auto', 'generate', 'casting', 'sparkle'],
  states: ['idle', 'casting'],
  duration: 600,
  parts: {
    stick: { d: line(H[0], H[1], TIP[0], TIP[1]), casting: { d: line(H[0], H[1], tip2[0], tip2[1]) } },
    star: { d: sparkle(STAR[0], STAR[1], 3.6, 1.2), origin: star2, casting: { d: sparkle(star2[0], star2[1], 3.6, 1.2) } },
    ...burstParts,
  },
  timing: {
    stick: { span: 0.5, ease: 'outBack' },
    star: { span: 0.5, ease: 'outBack' },
    s1: { delay: 0.3, span: 0.7, ease: 'outBack' },
    s2: { delay: 0.38, span: 0.62, ease: 'outBack' },
    s3: { delay: 0.46, span: 0.54, ease: 'outBack' },
  },
  transitions: {
    'idle>casting': { star: { span: 0.6, pop: 0.25, ease: 'outBack' } },
    'casting>idle': { s1: { span: 0.5, ease: 'in' }, s2: { span: 0.5, ease: 'in' }, s3: { span: 0.5, ease: 'in' }, stick: { delay: 0.2, span: 0.8, ease: 'inOut' }, star: { delay: 0.2, span: 0.8, ease: 'inOut' } },
  },
  loops: {
    casting: (t) => {
      const w = (ph) => 0.5 - 0.5 * Math.cos((t / 900 + ph) * Math.PI * 2);
      return {
        star: { scale: 1 + 0.08 * Math.sin((t / 900) * Math.PI * 2) },
        s1: { scale: 0.55 + 0.45 * w(0.5) },
        s2: { scale: 0.55 + 0.45 * w(0.83) },
        s3: { scale: 0.55 + 0.45 * w(0.17) },
      };
    },
  },
}));
