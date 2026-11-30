/** @mc-source  Bug → Fixed — the legs tuck away, the bug's body rounds into a badge and its wing seam bends into a check. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { align, arc, blob, ellipsePts, line, poly } from '../shapes.js';

const badge = ellipsePts(12, 12, 8.6, 8.6, 12);
const bugBody = align(ellipsePts(12, 14.6, 5.2, 6, 12), badge);

const leg = (x1, y1, x2, y2) => ({ d: line(x1, y1, x2, y2), fixed: { draw: 0 } });

export default registerMorpCon(defineMorpCon({
  name: 'bug-check',
  title: 'Bug to Check',
  category: 'tech',
  tier: 'paid',
  tags: ['bug', 'fix', 'fixed', 'debug', 'check', 'resolved', 'issue', 'qa', 'done'],
  states: ['bug', 'fixed'],
  duration: 640,
  parts: {
    body: { d: blob(bugBody), fixed: { d: blob(badge) } },
    seam: { d: poly([12, 10.4], [12, 14.8], [12, 18.8]), fixed: { d: poly([8, 12.4], [10.9, 15.3], [16.2, 9.6]) } },
    head: { d: arc(12, 8.6, 2.9, 180, 360), origin: [12, 8.6], fixed: { scale: 0, opacity: 0 } },
    antL: { d: line(10.4, 6.2, 8.8, 3.6), fixed: { draw: 0 } },
    antR: { d: line(13.6, 6.2, 15.2, 3.6), fixed: { draw: 0 } },
    l1: leg(6.9, 12, 3.6, 10.4),
    l2: leg(6.8, 15, 3.4, 15),
    l3: leg(7.3, 18, 4, 19.6),
    r1: leg(17.1, 12, 20.4, 10.4),
    r2: leg(17.2, 15, 20.6, 15),
    r3: leg(16.7, 18, 20, 19.6),
  },
  timing: {
    l1: { span: 0.3 }, r1: { span: 0.3 },
    l2: { delay: 0.05, span: 0.3 }, r2: { delay: 0.05, span: 0.3 },
    l3: { delay: 0.1, span: 0.3 }, r3: { delay: 0.1, span: 0.3 },
    antL: { span: 0.3 }, antR: { span: 0.3 },
  },
  transitions: {
    'bug>fixed': {
      head: { delay: 0.1, span: 0.35 },
      body: { delay: 0.2, span: 0.65, ease: 'outBack' },
      seam: { delay: 0.35, span: 0.65, ease: 'outBack', pop: 0.15 },
    },
    'fixed>bug': {
      seam: { span: 0.5 },
      body: { span: 0.6, ease: 'inOut' },
      head: { delay: 0.4, span: 0.4, ease: 'outBack' },
      antL: { delay: 0.6, span: 0.4 }, antR: { delay: 0.6, span: 0.4 },
      l1: { delay: 0.5, span: 0.3 }, r1: { delay: 0.5, span: 0.3 },
      l2: { delay: 0.58, span: 0.3 }, r2: { delay: 0.58, span: 0.3 },
      l3: { delay: 0.66, span: 0.3 }, r3: { delay: 0.66, span: 0.3 },
    },
  },
}));
