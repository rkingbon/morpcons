/** @mc-source  Certificate: idle ↔ awarded — a rosette seal stamps onto the corner (cutting the frame) and its ribbons drop. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, poly, rect } from '../shapes.js';

const S = [16.5, 15];

export default registerMorpCon(defineMorpCon({
  name: 'certificate',
  title: 'Certificate',
  category: 'learning',
  tier: 'free',
  tags: ['certificate', 'diploma', 'credential', 'award', 'completion'],
  states: ['idle', 'awarded'],
  duration: 560,
  parts: {
    cut: { role: 'mask', d: circle(S[0], S[1], 4.6), fill: 1, origin: S, scale: 0, awarded: { scale: 1 } },
    paper: { d: rect(2, 4, 20, 14, 2), mask: 'cut' },
    l1: { d: line(6, 8.5, 18, 8.5) },
    l2: { d: line(6, 12, 13, 12), awarded: { d: line(6, 12, 10.5, 12) } },
    l3: { d: line(6, 15, 11, 15), awarded: { d: line(6, 15, 10.5, 15) } },
    seal: { d: circle(S[0], S[1], 2.8), origin: S, scale: 0, awarded: { scale: 1 } },
    ribbonA: { d: poly([15, 17.4], [14.2, 21.5]), draw: 0, awarded: { draw: 1 } },
    ribbonB: { d: poly([18, 17.4], [18.8, 21.5]), draw: 0, awarded: { draw: 1 } },
  },
  transitions: {
    'idle>awarded': {
      l2: { span: 0.4 },
      l3: { span: 0.4 },
      cut: { delay: 0.15, span: 0.5, ease: 'outBack' },
      seal: { delay: 0.15, span: 0.5, ease: 'outBack', pop: 0.25 },
      ribbonA: { delay: 0.55, span: 0.45, ease: 'out' },
      ribbonB: { delay: 0.62, span: 0.38, ease: 'out' },
    },
    'awarded>idle': {
      ribbonA: { span: 0.35 },
      ribbonB: { span: 0.35 },
      seal: { delay: 0.25, span: 0.5, ease: 'in' },
      cut: { delay: 0.25, span: 0.5, ease: 'in' },
      l2: { delay: 0.55, span: 0.45 },
      l3: { delay: 0.55, span: 0.45 },
    },
  },
}));
