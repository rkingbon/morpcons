/** @mc-source  List and Detail: list ↔ detail — the list pane with its selected row narrows to the left as a detail pane with a heading and preview slides in from the right. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, rect } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'list-detail',
  title: 'List and Detail',
  category: 'layout',
  tier: 'paid',
  tags: ['list detail', 'master detail', 'split view', 'inbox layout', 'two pane', 'preview'],
  states: ['list', 'detail'],
  duration: 680,
  parts: {
    frame: { d: rect(3, 4, 18, 16, 2) },
    split: { d: line(21, 4, 21, 20), opacity: 0, detail: { d: line(11, 4, 11, 20), opacity: 1 } },
    r0: { d: line(6.5, 8, 17.5, 8), detail: { d: line(6, 8, 8, 8) } },
    sel: { d: rect(5, 10.5, 14, 3, 1.5), detail: { d: rect(5, 10.5, 4, 3, 1.5) } },
    r2: { d: line(6.5, 16, 17.5, 16), detail: { d: line(6, 16, 8, 16) } },
    head: { d: line(14, 8, 18, 8), x: 6, opacity: 0, detail: { x: 0, opacity: 1 } },
    media: { d: rect(14, 11, 4.5, 5.5, 1), x: 6, opacity: 0, detail: { x: 0, opacity: 1 } },
  },
  timing: {
    split: { span: 0.6, ease: 'out' },
    r0: { span: 0.55 }, sel: { span: 0.55 }, r2: { span: 0.55 },
    head: { delay: 0.3, span: 0.5, ease: 'out' },
    media: { delay: 0.4, span: 0.5, ease: 'out' },
  },
  transitions: {
    'detail>list': { head: { delay: 0, span: 0.35, ease: 'in' }, media: { delay: 0, span: 0.35, ease: 'in' }, split: { delay: 0.1, span: 0.6 } },
  },
}));
