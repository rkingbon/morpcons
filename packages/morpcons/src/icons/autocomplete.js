/** @mc-source  Autocomplete: idle → suggesting → accepted — ghost dashes appear after the typed text, then stretch into one solid line as the caret jumps to the end. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line } from '../shapes.js';

const blink = (t) => (Math.sin((t / 1000) * Math.PI * 2) > -0.1 ? 1 : 0.05);

export default registerMorpCon(defineMorpCon({
  name: 'autocomplete',
  title: 'Autocomplete',
  category: 'ai',
  tier: 'free',
  tags: ['autocomplete', 'suggest', 'complete', 'ghost text', 'copilot', 'inline'],
  states: ['idle', 'suggesting', 'accepted'],
  revert: { accepted: 1800 },
  duration: 520,
  parts: {
    top: { d: line(3, 7.5, 21, 7.5) },
    typed: { d: line(3, 15, 7.5, 15) },
    caret: { d: line(10.5, 13, 10.5, 17), accepted: { d: line(21, 13, 21, 17) } },
    g1: { d: line(13.5, 15, 14.5, 15), opacity: 0, suggesting: { opacity: 0.4 }, accepted: { d: line(7.5, 15, 12.5, 15), opacity: 1 } },
    g2: { d: line(17.5, 15, 18.5, 15), opacity: 0, suggesting: { opacity: 0.4 }, accepted: { d: line(12.5, 15, 17.5, 15), opacity: 1 } },
  },
  loops: {
    idle: (t) => ({ caret: { opacity: blink(t) } }),
    suggesting: (t) => ({ caret: { opacity: blink(t) } }),
  },
  transitions: {
    'idle>suggesting': { g1: { span: 0.5 }, g2: { delay: 0.2, span: 0.5 } },
    'suggesting>accepted': { g1: { span: 0.6, ease: 'out' }, g2: { delay: 0.1, span: 0.6, ease: 'out' }, caret: { span: 0.7, ease: 'out' } },
    'accepted>idle': { g1: { span: 0.5 }, g2: { span: 0.5 }, caret: { delay: 0.2, span: 0.8 } },
  },
}));
