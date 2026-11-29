/** @mc-source  AI chat: idle → thinking → done — the sparkle in the bubble pulses while it thinks, then becomes a check. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { poly, sparkle } from '../shapes.js';

const bubble = 'M 3 5 A 2 2 0 0 1 5 3 L 19 3 A 2 2 0 0 1 21 5 L 21 15 A 2 2 0 0 1 19 17 L 7.5 17 L 3 21 Z';
const S = [12, 10];

export default registerMorpCon(defineMorpCon({
  name: 'ai-chat',
  title: 'AI Chat',
  category: 'ai',
  tier: 'paid',
  tags: ['ai', 'chat', 'assistant', 'bot', 'message', 'thinking', 'copilot', 'done'],
  states: ['idle', 'thinking', 'done'],
  revert: { done: 1700 },
  duration: 500,
  parts: {
    bubble: { d: bubble, origin: [12, 10] },
    spark: { d: sparkle(S[0], S[1], 4.3, 1.2), origin: S, done: { scale: 0.2, opacity: 0, rotate: 45 } },
    check: { d: poly([8.6, 10.2], [11, 12.6], [15.6, 7.8]), draw: 0, done: { draw: 1 } },
  },
  loops: {
    thinking: (t) => ({
      spark: { rotate: Math.sin((t / 1000) * Math.PI * 2) * 25, scale: 0.85 + 0.2 * (0.5 - 0.5 * Math.cos((t / 500) * Math.PI * 2)) },
    }),
  },
  transitions: {
    'idle>thinking': { bubble: { pop: 0.05 } },
    'thinking>done': { spark: { span: 0.5, ease: 'in' }, check: { delay: 0.4, span: 0.6, ease: 'out', pop: 0.15 }, bubble: { delay: 0.4, span: 0.6, pop: 0.05 } },
    'done>idle': { check: { span: 0.35 }, spark: { delay: 0.25, span: 0.75, ease: 'outBack' } },
  },
}));
