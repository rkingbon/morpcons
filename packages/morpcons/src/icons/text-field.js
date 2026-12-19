/** @mc-source  Text Field: empty → focused → filled — a the input box border thickens, a caret blinks inside, then a line of text types in ahead of it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, rect } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'text-field',
  title: 'Text Field',
  category: 'layout',
  tier: 'free',
  tags: ['text field', 'input', 'textbox', 'field', 'form', 'entry'],
  states: ['empty', 'focused', 'filled'],
  duration: 520,
  parts: {
    ring: { d: rect(3, 7, 18, 10, 3), opacity: 0, focused: { d: rect(4.3, 8.3, 15.4, 7.4, 1.8), opacity: 1 }, filled: { d: rect(4.3, 8.3, 15.4, 7.4, 1.8), opacity: 1 } },
    box: { d: rect(3, 7, 18, 10, 3) },
    text: { d: line(7.5, 12, 13.5, 12), opacity: 0.35, draw: 0.75, focused: { opacity: 0, draw: 0 }, filled: { opacity: 1, draw: 1 } },
    caret: { d: line(7.5, 10.5, 7.5, 13.5), opacity: 0, focused: { opacity: 1 }, filled: { d: line(16, 10.5, 16, 13.5), opacity: 1 } },
  },
  timing: {
    ring: { span: 0.6, ease: 'out' },
    text: { span: 0.8, ease: 'linear' },
    caret: { span: 0.8, ease: 'linear' },
  },
  transitions: {
    'empty>focused': { text: { span: 0.3 }, caret: { delay: 0.3, span: 0.4 } },
  },
  loops: {
    focused: (t) => ({ caret: { opacity: Math.sin(t / 160) > 0 ? 1 : 0.15 } }),
  },
}));
