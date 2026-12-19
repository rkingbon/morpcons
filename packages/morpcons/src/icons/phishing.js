/** @mc-source  Phishing: idle ↔ caught — a fishing hook drops onto the envelope's edge and a warning mark flashes beside it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, poly, rect } from '../shapes.js';

const hook = (dy) => `M 13 ${1.5 + dy} L 13 ${8 + dy} A 3 3 0 0 1 7 ${8 + dy} L 7 ${6 + dy} L 5.6 ${7.4 + dy}`;
const pop = { origin: [19.5, 6], opacity: 0, scale: 0.3, caught: { opacity: 1, scale: 1 } };

export default registerMorpCon(defineMorpCon({
  name: 'phishing',
  title: 'Phishing',
  category: 'privacy',
  tier: 'paid',
  tags: ['phishing', 'scam', 'fraud', 'email scam', 'hook', 'security awareness'],
  states: ['idle', 'caught'],
  duration: 560,
  parts: {
    m: { role: 'mask', d: hook(0), maskWidth: 2.6, caught: { d: hook(5.5) } },
    body: { d: rect(2.5, 13, 19, 8.5, 2), mask: 'm' },
    flap: { d: poly([2.5, 14.5], [12, 19], [21.5, 14.5]), mask: 'm' },
    hook: { d: hook(0), caught: { d: hook(5.5) } },
    bar: { d: line(19.5, 2.5, 19.5, 6.5), ...pop },
    dot: { d: circle(19.5, 9.5, 0.2), ...pop },
  },
  transitions: {
    'idle>caught': { m: { span: 0.55, ease: 'in' }, hook: { span: 0.55, ease: 'in' }, bar: { delay: 0.5, span: 0.5, ease: 'outBack' }, dot: { delay: 0.55, span: 0.45, ease: 'outBack' } },
    'caught>idle': { bar: { span: 0.35 }, dot: { span: 0.35 }, m: { delay: 0.2, span: 0.8 }, hook: { delay: 0.2, span: 0.8 } },
  },
}));
