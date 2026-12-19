/** @mc-source  Trim: full ↔ trimmed — the bracket handles slide inward and the clip between them shrinks, leaving faint cut-off ends. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly, rect } from '../shapes.js';

const S = 3.5;

export default registerMorpCon(defineMorpCon({
  name: 'trim',
  title: 'Trim',
  category: 'audio-video',
  tier: 'paid',
  tags: ['trim', 'cut', 'clip', 'edit'],
  states: ['full', 'trimmed'],
  duration: 560,
  parts: {
    clip: { d: rect(6, 8, 12, 8, 1.5), trimmed: { d: rect(6 + S, 8, 12 - 2 * S, 8, 1.5) } },
    lh: { d: poly([5.5, 5], [3, 5], [3, 19], [5.5, 19]), trimmed: { x: S } },
    rh: { d: poly([18.5, 5], [21, 5], [21, 19], [18.5, 19]), trimmed: { x: -S } },
    le: { d: line(3, 12, 6, 12), opacity: 0, trimmed: { opacity: 0.4 } },
    re: { d: line(18, 12, 21, 12), opacity: 0, trimmed: { opacity: 0.4 } },
  },
  timing: { clip: { span: 0.7, ease: 'out' }, lh: { span: 0.7, ease: 'outBack' }, rh: { span: 0.7, ease: 'outBack' }, le: { delay: 0.4, span: 0.6 }, re: { delay: 0.4, span: 0.6 } },
}));
