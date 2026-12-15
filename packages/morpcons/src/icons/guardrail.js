/** @mc-source  Guardrail: idle ↔ blocked — an arrow runs into the striped barrier rail and stops with a bump that shoves the rail down. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly, rect } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'guardrail',
  title: 'Guardrail',
  category: 'ai',
  tier: 'paid',
  tags: ['guardrail', 'safety', 'policy', 'block', 'moderation', 'limit'],
  states: ['idle', 'blocked'],
  duration: 560,
  parts: {
    postL: { d: line(6, 16.5, 6, 21) },
    postR: { d: line(18, 16.5, 18, 21) },
    rail: { d: rect(2.5, 11, 19, 5.5, 1.5), origin: [12, 13.5] },
    s1: { d: line(8, 15, 10.5, 12.5), origin: [12, 13.5] },
    s2: { d: line(13.5, 15, 16, 12.5), origin: [12, 13.5] },
    shaft: { d: line(12, 2.5, 12, 8), opacity: 0, y: -5, blocked: { opacity: 1, y: 0 } },
    head: { d: poly([9.5, 5.5], [12, 8], [14.5, 5.5]), opacity: 0, y: -5, blocked: { opacity: 1, y: 0 } },
  },
  transitions: {
    'idle>blocked': {
      shaft: { span: 0.5, ease: 'in' },
      head: { span: 0.5, ease: 'in' },
      rail: { delay: 0.45, span: 0.55, hop: -1 },
      s1: { delay: 0.45, span: 0.55, hop: -1 },
      s2: { delay: 0.45, span: 0.55, hop: -1 },
      postL: { delay: 0.5, span: 0.5, hop: -0.4 },
      postR: { delay: 0.5, span: 0.5, hop: -0.4 },
    },
    'blocked>idle': { shaft: { span: 0.6, ease: 'inOut' }, head: { span: 0.6, ease: 'inOut' } },
  },
}));
