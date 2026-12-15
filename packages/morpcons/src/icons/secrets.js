/** @mc-source  Secrets: masked ↔ revealed — the masking dots stretch into a line of text and a cursor. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { rect } from '../shapes.js';

const dot = (x) => rect(x - 0.75, 11.25, 1.5, 1.5, 0.75);

export default registerMorpCon(defineMorpCon({
  name: 'secrets',
  title: 'Secrets',
  category: 'developer',
  tier: 'paid',
  tags: ['secrets', 'env vars', 'api key', 'token', 'masked', 'credentials'],
  states: ['masked', 'revealed'],
  duration: 500,
  parts: {
    field: { d: rect(2, 6.5, 20, 11, 3) },
    a: { d: dot(7), fill: 1, revealed: { d: rect(6, 12, 4.5, 0, 0), fill: 0 } },
    b: { d: dot(12), fill: 1, revealed: { d: rect(10.5, 12, 4.5, 0, 0), fill: 0 } },
    c: { d: dot(17), fill: 1, revealed: { d: rect(17.5, 9.5, 0, 5, 0), fill: 0 } },
  },
  loops: {
    revealed: (t) => ({ c: { opacity: 0.55 + 0.45 * Math.tanh(4 * Math.cos((t / 900) * Math.PI * 2)) } }),
  },
  transitions: {
    'masked>revealed': { a: { span: 0.7 }, b: { delay: 0.1, span: 0.7 }, c: { delay: 0.2, span: 0.8, ease: 'outBack' } },
    'revealed>masked': { c: { span: 0.7 }, b: { delay: 0.1, span: 0.7 }, a: { delay: 0.2, span: 0.8, ease: 'outBack' } },
  },
}));
