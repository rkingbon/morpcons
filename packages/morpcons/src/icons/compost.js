/** @mc-source  Compost: empty ↔ full — scraps drop into the leaf-marked bin and settle into a soil mound as a sprout grows from it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'compost',
  title: 'Compost',
  category: 'ecology',
  tier: 'free',
  tags: ['compost', 'organic', 'waste', 'soil', 'garden'],
  states: ['empty', 'full'],
  duration: 700,
  parts: {
    bin: { d: 'M 4.5 10 L 6 21 L 18 21 L 19.5 10' },
    rim: { d: line(3, 10, 21, 10) },
    mark: { d: 'M 10 17.5 C 10 15 11.5 13.5 14 13.5 C 14 16 12.5 17.5 10 17.5 Z' },
    mound: { d: 'M 6 10 Q 12 4.5 18 10', y: -6, opacity: 0, full: { y: 0, opacity: 1 } },
    stem: { d: line(12, 7.3, 12, 4), draw: 0, full: { draw: 1 } },
    sprout: { d: 'M 12 5 C 12 3.4 13.2 2.4 15.4 2.4 C 15.4 4 14.2 5 12 5 Z', origin: [12, 5], scale: 0, opacity: 0, full: { scale: 1, opacity: 1 } },
  },
  timing: { mound: { span: 0.55, ease: 'outBack' }, stem: { delay: 0.45, span: 0.4, ease: 'out' }, sprout: { delay: 0.6, span: 0.4, ease: 'outBack' } },
  transitions: { 'full>empty': { sprout: { delay: 0, span: 0.35 }, stem: { delay: 0.15, span: 0.35 }, mound: { delay: 0.35, span: 0.65, ease: 'in' } } },
}));
