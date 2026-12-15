/** @mc-source  Deploy: idle → deploying → deployed — the box lifts off its base on an up arrow, then the arrow folds into a check. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly, rect } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'deploy',
  title: 'Deploy',
  category: 'developer',
  tier: 'free',
  tags: ['deploy', 'ship', 'release', 'publish', 'production', 'launch'],
  states: ['idle', 'deploying', 'deployed'],
  revert: { deployed: 1800 },
  duration: 520,
  parts: {
    base: { d: line(4, 21, 20, 21) },
    box: { d: rect(8, 10, 8, 8, 1.5), deploying: { y: -7 }, deployed: { y: -7 } },
    tape: { d: line(12, 10, 12, 13), deploying: { y: -7 }, deployed: { y: -7 } },
    stem: { d: line(12, 19, 12, 13), draw: 0, deploying: { draw: 1 }, deployed: { draw: 0 } },
    head: {
      d: poly([9, 16.5], [12, 13.5], [15, 16.5]), opacity: 0, y: 2,
      deploying: { d: poly([9, 15.5], [12, 12.5], [15, 15.5]), opacity: 1, y: 0 },
      deployed: { d: poly([8.5, 15.5], [11, 18], [15.5, 13.5]), opacity: 1, y: 0 },
    },
  },
  loops: {
    deploying: (t) => {
      const b = Math.sin((t / 800) * Math.PI * 2);
      return { box: { y: -0.6 * b }, tape: { y: -0.6 * b }, stem: { y: -0.4 * b }, head: { y: -0.4 * b } };
    },
  },
  transitions: {
    'idle>deploying': { box: { ease: 'outBack' }, tape: { ease: 'outBack' }, stem: { delay: 0.25, span: 0.6 }, head: { delay: 0.35, span: 0.5, ease: 'out' } },
    'deploying>deployed': { stem: { span: 0.45 }, head: { delay: 0.2, span: 0.8, ease: 'out', pop: 0.15 } },
    'deployed>idle': { head: { span: 0.4 }, box: { delay: 0.25, span: 0.75, ease: 'out' }, tape: { delay: 0.25, span: 0.75, ease: 'out' } },
  },
}));
