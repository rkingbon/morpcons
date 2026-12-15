/** @mc-source  Environment: dev → staging → prod — the highlight climbs the stack one layer at a time. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { poly, polygon } from '../shapes.js';

const dim = 0.35;

export default registerMorpCon(defineMorpCon({
  name: 'env',
  title: 'Environment',
  category: 'developer',
  tier: 'paid',
  tags: ['environment', 'env', 'staging', 'production', 'development', 'config'],
  states: ['dev', 'staging', 'prod'],
  duration: 480,
  parts: {
    top: { d: polygon([12, 3], [21, 7.5], [12, 12], [3, 7.5]), origin: [12, 7.5], opacity: dim, prod: { opacity: 1, fill: 1 } },
    mid: { d: poly([3, 12], [12, 16.5], [21, 12]), origin: [12, 14], opacity: dim, staging: { opacity: 1 } },
    bottom: { d: poly([3, 16.5], [12, 21], [21, 16.5]), origin: [12, 18.5], dev: { opacity: 1 }, staging: { opacity: dim }, prod: { opacity: dim } },
  },
  transitions: {
    'dev>staging': { bottom: { span: 0.5 }, mid: { delay: 0.25, span: 0.75, pop: 0.12 } },
    'staging>prod': { mid: { span: 0.5 }, top: { delay: 0.25, span: 0.75, pop: 0.12 } },
    'prod>dev': { top: { span: 0.5 }, bottom: { delay: 0.25, span: 0.75, pop: 0.12 } },
    'prod>staging': { top: { span: 0.5 }, mid: { delay: 0.25, span: 0.75, pop: 0.12 } },
    'staging>dev': { mid: { span: 0.5 }, bottom: { delay: 0.25, span: 0.75, pop: 0.12 } },
  },
}));
