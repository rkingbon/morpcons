/** @mc-source  Karaoke: idle ↔ singing — the handheld ball mic tilts toward the singer and sparkles pop beside it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, poly, sparkle } from '../shapes.js';

const O = [12, 20.5];
const tilt = { origin: O, rotate: 14, singing: { rotate: -18 } };
const star = (c) => ({ origin: c, opacity: 0, scale: 0, singing: { opacity: 1, scale: 1 } });

export default registerMorpCon(defineMorpCon({
  name: 'karaoke',
  title: 'Karaoke',
  category: 'audio-video',
  tier: 'paid',
  tags: ['karaoke', 'sing', 'mic', 'party'],
  states: ['idle', 'singing'],
  duration: 640,
  parts: {
    ball: { d: circle(12, 7, 4.5), ...tilt },
    grille: { d: 'M 7.6 8 Q 12 9.6 16.4 8', ...tilt },
    handle: { d: poly([10, 11.1], [11, 20.5], [13, 20.5], [14, 11.1]), ...tilt },
    s1: { d: sparkle(18, 5, 3, 0.9), ...star([18, 5]) },
    s2: { d: sparkle(19.5, 12.5, 2.2, 0.7), ...star([19.5, 12.5]) },
  },
  timing: {
    ball: { span: 0.6, ease: 'outBack' }, grille: { span: 0.6, ease: 'outBack' }, handle: { span: 0.6, ease: 'outBack' },
    s1: { delay: 0.35, span: 0.5, ease: 'outBack' }, s2: { delay: 0.5, span: 0.5, ease: 'outBack' },
  },
  transitions: { 'singing>idle': { s1: { delay: 0, span: 0.3 }, s2: { delay: 0, span: 0.3 } } },
  loops: { singing: (t) => ({ s1: { scale: 0.85 + 0.15 * Math.cos(t / 260) }, s2: { scale: 0.85 + 0.15 * Math.cos(t / 260 + 2) } }) },
}));
