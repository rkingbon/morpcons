/** @mc-source  AI Vision: idle ↔ analyzing — a scan line sweeps the eye, the pupil narrows and the sparkle twinkles. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, sparkle } from '../shapes.js';

const eye = (h) =>
  `M 2.5 13.5 C 4.6 ${13.5 - h * 0.7} 7.6 ${13.5 - h} 11 ${13.5 - h} C 14.4 ${13.5 - h} 17.4 ${13.5 - h * 0.7} 19.5 13.5 ` +
  `C 17.4 ${13.5 + h * 0.7} 14.4 ${13.5 + h} 11 ${13.5 + h} C 7.6 ${13.5 + h} 4.6 ${13.5 + h * 0.7} 2.5 13.5 Z`;
const SP = [19, 5];

export default registerMorpCon(defineMorpCon({
  name: 'vision',
  title: 'AI Vision',
  category: 'ai',
  tier: 'paid',
  tags: ['vision', 'image analysis', 'computer vision', 'see', 'recognize', 'ai'],
  states: ['idle', 'analyzing'],
  duration: 500,
  parts: {
    eye: { d: eye(5.6), analyzing: { d: eye(5.2) } },
    pupil: { d: circle(11, 13.5, 2.8), origin: [11, 13.5], analyzing: { d: circle(11, 13.5, 1.6), fill: 1 } },
    beam: { d: line(11, 13.5, 11, 13.501), opacity: 0, analyzing: { d: line(4.5, 13.5, 17.5, 13.5), opacity: 1 } },
    spark: { d: sparkle(SP[0], SP[1], 3, 0.9), origin: SP },
  },
  loops: {
    analyzing: (t) => {
      const s = Math.sin((t / 1400) * Math.PI * 2);
      return {
        beam: { y: -3.2 * s, scale: 1 - 0.25 * Math.abs(s) },
        spark: { scale: 1 + 0.15 * Math.sin((t / 700) * Math.PI * 2) },
      };
    },
  },
  transitions: {
    'idle>analyzing': { pupil: { span: 0.6, ease: 'out' }, beam: { delay: 0.25, span: 0.75, ease: 'out' }, spark: { delay: 0.2, span: 0.6, pop: 0.3 } },
    'analyzing>idle': { beam: { span: 0.45 }, pupil: { delay: 0.2, span: 0.8, ease: 'outBack' } },
  },
}));
