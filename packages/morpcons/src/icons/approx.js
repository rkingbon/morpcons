/** @mc-source  Approximately: exact ↔ approximate — the two straight bars bend into two tilde waves. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob } from '../shapes.js';

const XS = [4.5, 8.25, 12, 15.75, 19.5];
const wave = (y, a) => blob(XS.map((x, i) => [x, y + [0, -a, 0, a, 0][i]]), { closed: false });

export default registerMorpCon(defineMorpCon({
  name: 'approx',
  title: 'Approximately',
  category: 'math',
  tier: 'paid',
  tags: ['approximately', 'about', 'estimate', 'tilde', 'roughly'],
  states: ['exact', 'approximate'],
  duration: 560,
  parts: {
    top: { d: wave(9.5, 0), approximate: { d: wave(9, 2) } },
    bottom: { d: wave(14.5, 0), approximate: { d: wave(15, 2) } },
  },
  timing: {
    top: { span: 0.8, ease: 'outBack' },
    bottom: { delay: 0.15, span: 0.8, ease: 'outBack' },
  },
}));
