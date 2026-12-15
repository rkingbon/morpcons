/** @mc-source  Deep Research: idle → researching → done — dots orbit inside the lens, speed up, then settle into a check. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, poly, polar } from '../shapes.js';

const L = [10.5, 10.5];
const dots = {};
[-90, 30, 150].forEach((a, i) => {
  const [x, y] = polar(L[0], L[1], 3, a);
  dots[`d${i}`] = { d: circle(x, y, 1), fill: 1, origin: L, done: { opacity: 0, scale: 0.3 } };
});

export default registerMorpCon(defineMorpCon({
  name: 'research',
  title: 'Deep Research',
  category: 'ai',
  tier: 'paid',
  tags: ['research', 'deep research', 'investigate', 'web', 'sources', 'search'],
  states: ['idle', 'researching', 'done'],
  revert: { done: 1800 },
  duration: 500,
  parts: {
    lens: { d: circle(L[0], L[1], 7) },
    handle: { d: line(15.6, 15.6, 20.5, 20.5) },
    ...dots,
    check: { d: poly([7.3, 10.7], [9.6, 13], [13.8, 8.5]), draw: 0, done: { draw: 1 } },
  },
  loops: {
    researching: (t) => {
      const r = t * 0.5 + 0.00012 * Math.min(t, 1500) ** 2;
      return { d0: { rotate: r }, d1: { rotate: r }, d2: { rotate: r } };
    },
  },
  transitions: {
    'idle>researching': { d0: { span: 0.6, pop: 0.3 }, d1: { delay: 0.1, span: 0.6, pop: 0.3 }, d2: { delay: 0.2, span: 0.6, pop: 0.3 } },
    'researching>done': {
      d0: { span: 0.45, ease: 'in' }, d1: { span: 0.45, ease: 'in' }, d2: { span: 0.45, ease: 'in' },
      check: { delay: 0.35, span: 0.65, ease: 'out', pop: 0.15 },
    },
    'done>idle': { check: { span: 0.4 }, d0: { delay: 0.3, span: 0.6, ease: 'outBack' }, d1: { delay: 0.35, span: 0.6, ease: 'outBack' }, d2: { delay: 0.4, span: 0.6, ease: 'outBack' } },
  },
}));
