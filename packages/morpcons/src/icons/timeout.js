/** @mc-source  Timeout: running ↔ expired — the clock's hands sweep up to twelve and an x badge stamps onto the face. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line } from '../shapes.js';

const B = [18, 18];
const pop = { origin: B, opacity: 0, scale: 1.8, expired: { opacity: 1, scale: 1 } };

export default registerMorpCon(defineMorpCon({
  name: 'timeout',
  title: 'Timeout',
  category: 'alerts',
  tier: 'paid',
  tags: ['timeout', 'expired', 'timed out', 'session', 'deadline', 'late'],
  states: ['running', 'expired'],
  duration: 680,
  parts: {
    m: { role: 'mask', d: circle(18, 18, 4.2), fill: 1, maskWidth: 2.4, origin: B, scale: 0, expired: { scale: 1 } },
    face: { d: circle(12, 12, 9), mask: 'm' },
    minute: { d: line(12, 12, 12, 6.5), origin: [12, 12], rotate: 210, expired: { rotate: 360 } },
    hour: { d: line(12, 12, 12, 8.5), origin: [12, 12], rotate: 100, expired: { rotate: 360 } },
    x1: { d: line(16.2, 16.2, 19.8, 19.8), ...pop },
    x2: { d: line(19.8, 16.2, 16.2, 19.8), ...pop },
  },
  loops: { running: (t) => ({ minute: { rotate: t * 0.12 } }) },
  timing: {
    minute: { span: 0.55, ease: 'inOut' },
    hour: { span: 0.55, ease: 'inOut' },
    m: { delay: 0.5, span: 0.4, ease: 'out' },
    x1: { delay: 0.5, span: 0.45, ease: 'outBack' },
    x2: { delay: 0.58, span: 0.42, ease: 'outBack' },
  },
  transitions: {
    'expired>running': { x1: { delay: 0, span: 0.35, ease: 'in' }, x2: { delay: 0, span: 0.35, ease: 'in' }, m: { delay: 0.1, span: 0.35 }, minute: { delay: 0.3, span: 0.6 }, hour: { delay: 0.3, span: 0.6 } },
  },
}));
