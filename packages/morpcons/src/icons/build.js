/** @mc-source  Build: idle → building → built — the top block lifts and tilts while it's placed, then drops onto the stack with a check. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { poly, rect } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'build',
  title: 'Build',
  category: 'developer',
  tier: 'paid',
  tags: ['build', 'compile', 'bundle', 'make', 'artifact', 'assemble'],
  states: ['idle', 'building', 'built'],
  revert: { built: 1800 },
  duration: 520,
  parts: {
    left: { d: rect(3.5, 14, 7, 7, 1.5) },
    right: { d: rect(13.5, 14, 7, 7, 1.5) },
    top: { d: rect(8.5, 4.5, 7, 7, 1.5), origin: [12, 8], building: { y: -1.5, rotate: -14 }, built: { y: 0 } },
    check: { d: poly([9.9, 8.2], [11.4, 9.7], [14.1, 6.6]), origin: [12, 8], draw: 0, built: { draw: 1 } },
  },
  loops: {
    building: (t) => {
      const s = Math.sin((t / 900) * Math.PI * 2);
      return { top: { rotate: 6 * s, y: -0.5 * Math.cos((t / 900) * Math.PI * 2) } };
    },
  },
  transitions: {
    'idle>building': { top: { ease: 'outBack' } },
    'building>built': { top: { span: 0.55, ease: 'in' }, left: { delay: 0.5, span: 0.4, hop: -0.6 }, right: { delay: 0.5, span: 0.4, hop: -0.6 }, check: { delay: 0.55, span: 0.45, ease: 'out' } },
    'built>idle': { check: { span: 0.5 } },
  },
}));
