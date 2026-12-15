/** @mc-source  Model Training: idle → training → trained — a loss curve draws downward across the axes, the end dot settles and a check pops beside it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, poly } from '../shapes.js';

const curve = 'M 7 4.5 C 8.5 12 11 15.5 19.5 16';
const E = [19.5, 16];

export default registerMorpCon(defineMorpCon({
  name: 'training',
  title: 'Model Training',
  category: 'ai',
  tier: 'paid',
  tags: ['training', 'learn', 'loss', 'curve', 'model', 'fit'],
  states: ['idle', 'training', 'trained'],
  duration: 620,
  parts: {
    axes: { d: poly([3, 3], [3, 21], [21, 21]) },
    ghost: { d: curve, opacity: 0.3, training: { opacity: 0 }, trained: { opacity: 0 } },
    curve: { d: curve, draw: 0, training: { draw: 1 }, trained: { draw: 1 } },
    dot: { d: circle(E[0], E[1], 0.9), origin: E, fill: 1, scale: 0, opacity: 0, training: { scale: 1, opacity: 1 }, trained: { scale: 1, opacity: 1 } },
    check: { d: poly([14, 8], [16, 10], [20, 6]), draw: 0, trained: { draw: 1 } },
  },
  loops: {
    training: (t) => ({ dot: { scale: 1 + 0.35 * (0.5 - 0.5 * Math.cos((t / 900) * Math.PI * 2)) } }),
  },
  transitions: {
    'idle>training': { curve: { span: 0.85, ease: 'inOut' }, ghost: { delay: 0.5, span: 0.5 }, dot: { delay: 0.75, span: 0.25, ease: 'outBack' } },
    'training>trained': { dot: { span: 0.5, ease: 'out' }, check: { delay: 0.35, span: 0.65, ease: 'out', pop: 0.15 } },
    'idle>trained': { curve: { span: 0.7 }, ghost: { delay: 0.4, span: 0.5 }, dot: { delay: 0.6, span: 0.3, ease: 'outBack' }, check: { delay: 0.6, span: 0.4, ease: 'out' } },
    'trained>idle': { check: { span: 0.35 }, dot: { span: 0.35 }, curve: { delay: 0.2, span: 0.7, ease: 'in' }, ghost: { delay: 0.5, span: 0.5 } },
  },
}));
