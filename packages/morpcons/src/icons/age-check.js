/** @mc-source  Age Verification: unverified ↔ verified — the plus of a big 18+ folds its two arms into a check. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, poly } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'age-check',
  title: 'Age Verification',
  category: 'identity',
  tier: 'paid',
  tags: ['age verification', '18+', 'adult', 'restricted', 'age gate', 'verify'],
  states: ['unverified', 'verified'],
  duration: 560,
  parts: {
    one: { d: poly([3, 8.5], [5, 6.5], [5, 17.5]) },
    eightTop: { d: circle(10.5, 9.25, 2.75) },
    eightBottom: { d: circle(10.5, 14.75, 2.75) },
    // plus arms become the short and long legs of a check
    armH: { d: line(15, 12, 20, 12), verified: { d: line(14.5, 12.5, 16.5, 14.5) } },
    armV: { d: line(17.5, 9.5, 17.5, 14.5), verified: { d: line(16.5, 14.5, 21, 9.5) } },
  },
  transitions: {
    'unverified>verified': {
      armH: { span: 0.7, ease: 'outBack' },
      armV: { delay: 0.1, span: 0.7, ease: 'outBack' },
      one: { delay: 0.55, span: 0.45, hop: 1.2 },
      eightTop: { delay: 0.6, span: 0.4, hop: 1.2 },
      eightBottom: { delay: 0.6, span: 0.4, hop: 1.2 },
    },
    'verified>unverified': { armH: { span: 0.7 }, armV: { span: 0.7 } },
  },
}));
