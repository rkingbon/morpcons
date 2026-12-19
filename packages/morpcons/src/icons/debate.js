/** @mc-source  Debate: idle ↔ arguing — two facing speech bubbles tilt in and bump together while spark lines flash where they meet. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, polar } from '../shapes.js';

const LEFT = 'M 4 4.5 L 8.5 4.5 Q 10.5 4.5 10.5 6.5 L 10.5 10.5 Q 10.5 12.5 8.5 12.5 L 6.5 12.5 L 3.5 15.5 L 3.5 12.4 Q 2 12 2 10.5 L 2 6.5 Q 2 4.5 4 4.5 Z';
const RIGHT = LEFT.replace(/(-?\d+\.?\d*) (-?\d+\.?\d*)/g, (_, x, y) => `${24 - x} ${+y + 4.5}`);
const S = [12, 7.6];
const spark = (a) => line(...polar(S[0], S[1], 1.6, a), ...polar(S[0], S[1], 3.6, a));
const SPARKS = [-90, -35, -145].map(spark).join(' ');
const ZERO = [-90, -35, -145].map((a) => line(...polar(S[0], S[1], 1.6, a), ...polar(S[0], S[1], 1.6, a))).join(' ');

export default registerMorpCon(defineMorpCon({
  name: 'debate',
  title: 'Debate',
  category: 'community',
  tier: 'paid',
  tags: ['debate', 'discussion', 'argue', 'opinions', 'versus', 'conversation'],
  states: ['idle', 'arguing'],
  duration: 700,
  parts: {
    left: { d: LEFT, origin: [6, 8.5], arguing: { x: 0.7, rotate: 9 } },
    right: { d: RIGHT, origin: [18, 13], arguing: { x: -0.7, rotate: 9 } },
    sparks: { d: ZERO, opacity: 0, arguing: { d: SPARKS, opacity: 1 } },
  },
  transitions: {
    'idle>arguing': {
      left: { span: 0.55, ease: 'outBack' }, right: { span: 0.55, ease: 'outBack' },
      sparks: { delay: 0.35, span: 0.5, ease: 'outBack' },
    },
    'arguing>idle': { sparks: { span: 0.35, ease: 'in' }, left: { delay: 0.15, span: 0.6 }, right: { delay: 0.15, span: 0.6 } },
  },
}));
