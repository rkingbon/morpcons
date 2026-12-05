/** @mc-source  Express Shipping: idle ↔ express — the box lurches forward, leaning into the motion, as speed lines streak out behind it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, rect } from '../shapes.js';

const go = (d) => ({ d, origin: [15, 18.5], express: { x: 3, rotate: 6 } });
const streak = (x1, x2, y) => ({ d: line(x1, y, x1, y), opacity: 0, express: { d: line(x1, y, x2, y), opacity: 1 } });
const flick = (t, ph) => ({ x: -0.8 * Math.abs(Math.sin(t / 140 + ph)) });

export default registerMorpCon(defineMorpCon({
  name: 'express',
  title: 'Express Shipping',
  category: 'shipping',
  tier: 'free',
  tags: ['express', 'fast', 'next day', 'priority', 'rush'],
  states: ['idle', 'express'],
  duration: 520,
  parts: {
    box: go(rect(6.5, 6.5, 11, 11, 1.5)),
    tape: go(line(12, 6.5, 12, 10)),
    s1: streak(7, 2.5, 9),
    s2: streak(7, 3.5, 12.5),
    s3: streak(7, 4.5, 16),
  },
  loops: {
    express: (t) => ({ s1: flick(t, 0), s2: flick(t, 1.2), s3: flick(t, 2.4) }),
  },
  transitions: {
    'idle>express': {
      box: { span: 0.6, ease: 'outBack' }, tape: { span: 0.6, ease: 'outBack' },
      s1: { delay: 0.25, span: 0.5, ease: 'out' }, s2: { delay: 0.35, span: 0.5, ease: 'out' }, s3: { delay: 0.45, span: 0.55, ease: 'out' },
    },
    'express>idle': {
      s1: { span: 0.4 }, s2: { span: 0.4 }, s3: { span: 0.4 },
      box: { delay: 0.2, span: 0.8, ease: 'outBack' }, tape: { delay: 0.2, span: 0.8, ease: 'outBack' },
    },
  },
}));
